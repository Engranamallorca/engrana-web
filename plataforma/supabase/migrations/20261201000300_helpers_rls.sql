-- =====================================================================
-- Engrana · 0003 · Funciones de ayuda, reglas de asientos, RPC de
-- organizaciones/invitaciones y políticas RLS.
--
-- Todas las funciones de ayuda son SECURITY DEFINER con search_path
-- vacío para poder usarse dentro de políticas sin recursión.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Funciones de ayuda
-- ---------------------------------------------------------------------
create or replace function public.is_superadmin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select p.is_superadmin from public.profiles p where p.id = (select auth.uid())),
    false
  );
$$;

create or replace function public.is_member(org_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.memberships m
    where m.organization_id = org_id and m.user_id = (select auth.uid())
  );
$$;

create or replace function public.has_role(org_id uuid, roles public.member_role[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.memberships m
    where m.organization_id = org_id
      and m.user_id = (select auth.uid())
      and m.role = any (roles)
  );
$$;

-- ¿La cuenta de la organización permite usar la app ahora mismo?
-- active → sí; past_due → solo dentro de la gracia; locked / canceled → no.
create or replace function public.org_access_ok(p_status public.org_status, p_grace_until timestamptz)
returns boolean
language sql
stable
set search_path = ''
as $$
  select case p_status
    when 'active' then true
    when 'past_due' then p_grace_until is not null and p_grace_until > now()
    else false
  end;
$$;

-- Regla de una fila de organization_modules. Debe coincidir con
-- lib/entitlements.ts (isModuleRowEnabled).
create or replace function public.module_row_enabled(
  p_status public.module_status,
  p_trial_ends_at timestamptz,
  p_org_status public.org_status,
  p_grace_until timestamptz
)
returns boolean
language sql
stable
set search_path = ''
as $$
  select public.org_access_ok(p_org_status, p_grace_until)
    and case p_status
      when 'active' then true
      when 'trialing' then p_trial_ends_at is null or p_trial_ends_at > now()
      when 'past_due' then true
      else false
    end;
$$;

-- true solo si el módulo está active/trialing (o past_due en gracia)
-- y la organización no está bloqueada ni cancelada.
create or replace function public.has_module(org_id uuid, p_module_key text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.organization_modules om
    join public.organizations o on o.id = om.organization_id
    where om.organization_id = org_id
      and om.module_key = p_module_key
      and public.module_row_enabled(om.status, om.trial_ends_at, o.status, o.grace_until)
  );
$$;

-- Miembro de una organización que puede escribir (no bloqueada).
create or replace function public.org_writable(org_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.is_member(org_id) and exists (
    select 1 from public.organizations o
    where o.id = org_id and public.org_access_ok(o.status, o.grace_until)
  );
$$;

-- ---------------------------------------------------------------------
-- Asientos
-- Límite = máximo de asientos entre los módulos habilitados; mínimo 1
-- (el propietario). Ocupados = miembros + invitaciones pendientes vigentes.
-- Debe coincidir con lib/entitlements.ts.
-- TODO(jaume): confirmar si los roles owner/admin consumen asiento.
-- ---------------------------------------------------------------------
create or replace function public.seat_limit(org_id uuid)
returns int
language sql
stable
security definer
set search_path = ''
as $$
  select greatest(1, coalesce(max(om.seats), 0))::int
  from public.organization_modules om
  join public.organizations o on o.id = om.organization_id
  where om.organization_id = org_id
    and public.module_row_enabled(om.status, om.trial_ends_at, o.status, o.grace_until);
$$;

create or replace function public.seats_used(org_id uuid)
returns int
language sql
stable
security definer
set search_path = ''
as $$
  select (
    (select count(*) from public.memberships m where m.organization_id = org_id)
    + (select count(*) from public.invitations i
       where i.organization_id = org_id and i.accepted_at is null and i.expires_at > now())
  )::int;
$$;

create or replace function public.enforce_invitation_seats()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- Las invitaciones caducadas para el mismo email se sustituyen.
  delete from public.invitations
  where organization_id = new.organization_id
    and email = new.email
    and accepted_at is null
    and expires_at <= now();

  if public.seats_used(new.organization_id) >= public.seat_limit(new.organization_id) then
    raise exception 'seat_limit_reached' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger invitations_enforce_seats before insert on public.invitations
  for each row execute function public.enforce_invitation_seats();

-- Nunca dejar una organización sin propietario.
create or replace function public.protect_last_owner()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if old.role = 'owner' and (tg_op = 'DELETE' or new.role <> 'owner') then
    if not exists (
      select 1 from public.memberships m
      where m.organization_id = old.organization_id and m.role = 'owner' and m.id <> old.id
    ) and exists (select 1 from public.organizations o where o.id = old.organization_id) then
      raise exception 'last_owner' using errcode = 'P0001';
    end if;
  end if;
  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

create trigger memberships_protect_last_owner before update or delete on public.memberships
  for each row execute function public.protect_last_owner();

-- ---------------------------------------------------------------------
-- RPC: crear organización (el usuario queda como owner)
-- ---------------------------------------------------------------------
create or replace function public.create_organization(
  p_name text,
  p_slug text,
  p_country text,
  p_vat_id text default null,
  p_timezone text default 'Europe/Madrid',
  p_locale text default 'es'
)
returns public.organizations
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_org public.organizations;
begin
  if v_uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if lower(p_slug) in ('admin', 'api', 'login', 'signup', 'onboarding', 'invite', 'auth', 'account',
                       'forgot-password', 'reset-password', 'settings', 'billing', 'app', 'www', 'static') then
    raise exception 'slug_reserved' using errcode = 'P0001';
  end if;

  insert into public.organizations (name, slug, country, vat_id, timezone, locale, created_by)
  values (trim(p_name), lower(p_slug), upper(p_country), nullif(trim(coalesce(p_vat_id, '')), ''),
          coalesce(p_timezone, 'Europe/Madrid'), coalesce(p_locale, 'es'), v_uid)
  returning * into v_org;

  insert into public.memberships (organization_id, user_id, role)
  values (v_org.id, v_uid, 'owner');

  insert into public.audit_log (actor_user_id, organization_id, action, details)
  values (v_uid, v_org.id, 'organization.created', jsonb_build_object('name', v_org.name, 'slug', v_org.slug));

  return v_org;
end;
$$;

-- ---------------------------------------------------------------------
-- RPC: aceptar invitación
-- ---------------------------------------------------------------------
create or replace function public.accept_invitation(p_token text)
returns public.organizations
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_email text := lower((select auth.jwt()) ->> 'email');
  v_inv public.invitations;
  v_org public.organizations;
begin
  if v_uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;

  select * into v_inv from public.invitations where token = p_token for update;
  if not found then
    raise exception 'invitation_not_found' using errcode = 'P0001';
  end if;
  if v_inv.accepted_at is not null then
    raise exception 'invitation_used' using errcode = 'P0001';
  end if;
  if v_inv.expires_at <= now() then
    raise exception 'invitation_expired' using errcode = 'P0001';
  end if;
  if v_inv.email <> v_email then
    raise exception 'invitation_email_mismatch' using errcode = 'P0001';
  end if;

  select * into v_org from public.organizations where id = v_inv.organization_id;

  if not exists (select 1 from public.memberships where organization_id = v_inv.organization_id and user_id = v_uid) then
    -- La invitación ya ocupaba un asiento; solo comprobamos que no se hayan reducido.
    if (select count(*) from public.memberships where organization_id = v_inv.organization_id)
       >= public.seat_limit(v_inv.organization_id) then
      raise exception 'seat_limit_reached' using errcode = 'P0001';
    end if;
    insert into public.memberships (organization_id, user_id, role)
    values (v_inv.organization_id, v_uid, v_inv.role);
  end if;

  update public.invitations set accepted_at = now() where id = v_inv.id;

  insert into public.audit_log (actor_user_id, organization_id, action, details)
  values (v_uid, v_inv.organization_id, 'invitation.accepted', jsonb_build_object('email', v_inv.email, 'role', v_inv.role));

  return v_org;
end;
$$;

-- Datos mínimos de una invitación para mostrarla antes de aceptarla.
create or replace function public.get_invitation(p_token text)
returns table (organization_name text, email text, role public.member_role, expires_at timestamptz, accepted boolean)
language sql
stable
security definer
set search_path = ''
as $$
  select o.name, i.email, i.role, i.expires_at, i.accepted_at is not null
  from public.invitations i
  join public.organizations o on o.id = i.organization_id
  where i.token = p_token;
$$;

-- ---------------------------------------------------------------------
-- Permisos de ejecución
-- ---------------------------------------------------------------------
revoke execute on function public.create_organization(text, text, text, text, text, text) from public, anon;
revoke execute on function public.accept_invitation(text) from public, anon;
grant execute on function public.create_organization(text, text, text, text, text, text) to authenticated;
grant execute on function public.accept_invitation(text) to authenticated;
grant execute on function public.get_invitation(text) to anon, authenticated;

-- ---------------------------------------------------------------------
-- Permisos por columna: el usuario no puede tocar campos de facturación
-- ni hacerse superadmin. Esos los escribe solo el servidor (service_role).
-- ---------------------------------------------------------------------
revoke insert, update, delete on public.profiles from anon, authenticated;
grant update (full_name, locale) on public.profiles to authenticated;

revoke insert, update, delete on public.organizations from anon, authenticated;
grant update (name, country, vat_id, timezone, locale) on public.organizations to authenticated;

revoke insert, update, delete on public.memberships from anon;
revoke insert on public.memberships from authenticated;           -- solo vía RPC
revoke update on public.memberships from authenticated;
grant update (role) on public.memberships to authenticated;

revoke all on public.invitations from anon;
revoke update on public.invitations from authenticated;

revoke insert, update, delete on public.modules from anon, authenticated;
revoke insert, update, delete on public.organization_modules from anon, authenticated;
revoke all on public.stripe_events from anon, authenticated;
revoke insert, delete on public.admin_notifications from anon, authenticated;
revoke update on public.admin_notifications from anon, authenticated;
grant update (read_at) on public.admin_notifications to authenticated;
revoke insert, update, delete on public.audit_log from anon, authenticated;
revoke all on public.push_subscriptions from anon;

-- ---------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.memberships enable row level security;
alter table public.invitations enable row level security;
alter table public.modules enable row level security;
alter table public.organization_modules enable row level security;
alter table public.stripe_events enable row level security;
alter table public.admin_notifications enable row level security;
alter table public.audit_log enable row level security;
alter table public.push_subscriptions enable row level security;

-- profiles: el propio, los compañeros de organización y el superadmin.
create policy profiles_select on public.profiles for select to authenticated
  using (
    id = (select auth.uid())
    or (select public.is_superadmin())
    or exists (
      select 1 from public.memberships me
      join public.memberships other on other.organization_id = me.organization_id
      where me.user_id = (select auth.uid()) and other.user_id = profiles.id
    )
  );
create policy profiles_update_own on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- organizations
create policy organizations_select on public.organizations for select to authenticated
  using ((select public.is_member(id)) or (select public.is_superadmin()));
create policy organizations_update on public.organizations for update to authenticated
  using ((select public.has_role(id, array['owner', 'admin']::public.member_role[])))
  with check ((select public.has_role(id, array['owner', 'admin']::public.member_role[])));

-- memberships
create policy memberships_select on public.memberships for select to authenticated
  using ((select public.is_member(organization_id)) or (select public.is_superadmin()));
create policy memberships_update on public.memberships for update to authenticated
  using ((select public.has_role(organization_id, array['owner', 'admin']::public.member_role[])))
  with check (
    (select public.has_role(organization_id, array['owner', 'admin']::public.member_role[]))
    -- solo un owner puede nombrar a otro owner
    and (role <> 'owner' or (select public.has_role(organization_id, array['owner']::public.member_role[])))
  );
create policy memberships_delete on public.memberships for delete to authenticated
  using (
    user_id = (select auth.uid())
    or (select public.has_role(organization_id, array['owner', 'admin']::public.member_role[]))
  );

-- invitations: gestionan owner y admin.
create policy invitations_select on public.invitations for select to authenticated
  using (
    (select public.has_role(organization_id, array['owner', 'admin']::public.member_role[]))
    or (select public.is_superadmin())
  );
create policy invitations_insert on public.invitations for insert to authenticated
  with check (
    (select public.has_role(organization_id, array['owner', 'admin']::public.member_role[]))
    and (select public.org_writable(organization_id))
    and invited_by = (select auth.uid())
  );
create policy invitations_delete on public.invitations for delete to authenticated
  using ((select public.has_role(organization_id, array['owner', 'admin']::public.member_role[])));

-- modules: catálogo público.
create policy modules_select on public.modules for select to anon, authenticated using (true);

-- organization_modules: lectura para miembros; escritura solo servidor.
create policy organization_modules_select on public.organization_modules for select to authenticated
  using ((select public.is_member(organization_id)) or (select public.is_superadmin()));

-- stripe_events: sin políticas (solo service_role).

-- admin_notifications: solo superadmin.
create policy admin_notifications_select on public.admin_notifications for select to authenticated
  using ((select public.is_superadmin()));
create policy admin_notifications_update on public.admin_notifications for update to authenticated
  using ((select public.is_superadmin())) with check ((select public.is_superadmin()));

-- audit_log: superadmin todo; owner/admin lo de su organización.
create policy audit_log_select on public.audit_log for select to authenticated
  using (
    (select public.is_superadmin())
    or (organization_id is not null
        and (select public.has_role(organization_id, array['owner', 'admin']::public.member_role[])))
  );

-- push_subscriptions: cada usuario las suyas.
create policy push_subscriptions_own on public.push_subscriptions for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- ---------------------------------------------------------------------
-- Asientos para la app: solo miembros o superadmin.
-- Las funciones internas no se exponen por la API.
-- ---------------------------------------------------------------------
create or replace function public.get_seat_usage(org_id uuid)
returns table (used int, seat_limit int)
language sql
stable
security definer
set search_path = ''
as $$
  select public.seats_used(org_id), public.seat_limit(org_id)
  where public.is_member(org_id) or public.is_superadmin();
$$;

revoke execute on function public.seats_used(uuid) from public, anon, authenticated;
revoke execute on function public.seat_limit(uuid) from public, anon, authenticated;
revoke execute on function public.enforce_invitation_seats() from public, anon, authenticated;
revoke execute on function public.protect_last_owner() from public, anon, authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.handle_user_email_change() from public, anon, authenticated;
grant execute on function public.get_seat_usage(uuid) to authenticated;
