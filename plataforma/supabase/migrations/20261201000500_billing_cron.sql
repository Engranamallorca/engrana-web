-- =====================================================================
-- Engrana · 0005 · Tareas programadas de facturación (pg_cron).
--   1. Cada día: bloquear organizaciones con la gracia vencida,
--      caducar pruebas manuales y marcar borrados RGPD.
--   2. Cada día: llamar a /api/cron/reconcile (reconciliación con Stripe
--      y envío de avisos pendientes). Necesita en Vault los secretos
--      'app_url' y 'cron_secret' (ver README).
-- =====================================================================

create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;

create or replace function public.billing_daily_maintenance()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_locked int := 0;
  v_trials int := 0;
  r record;
begin
  -- 1. Gracia vencida → locked (datos conservados).
  for r in
    update public.organizations
       set status = 'locked'
     where status = 'past_due'
       and (grace_until is null or grace_until <= now())
    returning id, name, grace_until
  loop
    v_locked := v_locked + 1;
    update public.organization_modules
       set status = 'locked'
     where organization_id = r.id and status = 'past_due';
    insert into public.admin_notifications (type, organization_id, payload)
    values ('locked', r.id, jsonb_build_object('organization_name', r.name, 'grace_until', r.grace_until));
    insert into public.audit_log (actor_user_id, organization_id, action, details)
    values (null, r.id, 'billing.locked', jsonb_build_object('reason', 'grace_expired', 'grace_until', r.grace_until));
  end loop;

  -- 2. Pruebas manuales caducadas → canceled.
  with expired as (
    update public.organization_modules
       set status = 'canceled'
     where status = 'trialing' and source = 'manual'
       and trial_ends_at is not null and trial_ends_at <= now()
    returning organization_id, module_key
  )
  insert into public.audit_log (actor_user_id, organization_id, action, details)
  select null, organization_id, 'module.trial_expired', jsonb_build_object('module_key', module_key)
  from expired;
  get diagnostics v_trials = row_count;

  -- 3. Organizaciones canceladas: fecha de borrado a 90 días.
  -- TODO(jaume): job de borrado definitivo cuando scheduled_deletion_at <= now().
  update public.organizations
     set scheduled_deletion_at = canceled_at + interval '90 days'
   where status = 'canceled' and canceled_at is not null and scheduled_deletion_at is null;

  return jsonb_build_object('locked', v_locked, 'trials_expired', v_trials);
end;
$$;

revoke execute on function public.billing_daily_maintenance() from public, anon, authenticated;

-- Llama al endpoint de reconciliación de la app (si está configurado en Vault).
create or replace function public.call_reconcile_endpoint()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_url text;
  v_secret text;
begin
  select decrypted_secret into v_url from vault.decrypted_secrets where name = 'app_url';
  select decrypted_secret into v_secret from vault.decrypted_secrets where name = 'cron_secret';
  if v_url is null or v_secret is null then
    raise notice 'reconcile: app_url/cron_secret no configurados en Vault';
    return;
  end if;
  perform net.http_post(
    url := rtrim(v_url, '/') || '/api/cron/reconcile',
    headers := jsonb_build_object('Authorization', 'Bearer ' || v_secret, 'Content-Type', 'application/json'),
    body := '{}'::jsonb,
    timeout_milliseconds := 60000
  );
end;
$$;

revoke execute on function public.call_reconcile_endpoint() from public, anon, authenticated;

-- 03:15 UTC: bloqueos; 03:45 UTC: reconciliación con Stripe y avisos pendientes.
select cron.schedule('engrana-billing-daily', '15 3 * * *', $$select public.billing_daily_maintenance()$$);
select cron.schedule('engrana-reconcile-stripe', '45 3 * * *', $$select public.call_reconcile_endpoint()$$);
