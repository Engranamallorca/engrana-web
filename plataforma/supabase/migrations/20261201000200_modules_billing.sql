-- =====================================================================
-- Engrana · 0002 · Catálogo de módulos, contratación, Stripe, avisos
-- al superadmin y registro de auditoría.
-- =====================================================================

create type public.module_status as enum ('active', 'trialing', 'past_due', 'locked', 'canceled');
create type public.module_source as enum ('stripe', 'manual');
create type public.admin_notification_type as enum (
  'new_sale', 'module_added', 'payment_failed', 'locked', 'reactivated', 'canceled'
);

-- ---------------------------------------------------------------------
-- modules (catálogo)
-- ---------------------------------------------------------------------
create table public.modules (
  key text primary key check (key in ('captacion_reactivacion', 'pipeline', 'correos_ia', 'informes')),
  name jsonb not null,          -- {"es": "...", "en": "..."}
  description jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,   -- se puede contratar
  sort_order int not null default 0
);

insert into public.modules (key, name, description, is_active, sort_order) values
  ('captacion_reactivacion',
   '{"es": "Captación y reactivación", "en": "Lead capture and reactivation"}',
   '{"es": "Capta leads nuevos y reactiva contactos dormidos con seguimiento automático.", "en": "Capture new leads and reactivate dormant contacts with automatic follow-up."}',
   true, 10),
  ('pipeline',
   '{"es": "Pipeline", "en": "Pipeline"}',
   '{"es": "Oportunidades por fases con recordatorios automáticos.", "en": "Stage-based opportunities with automatic reminders."}',
   true, 20),
  ('correos_ia',
   '{"es": "Correos con IA", "en": "AI email"}',
   '{"es": "Lectura y clasificación de correos de clientes con IA.", "en": "AI reading and classification of customer emails."}',
   false, 30),
  ('informes',
   '{"es": "Informes", "en": "Reports"}',
   '{"es": "Informes comerciales.", "en": "Sales reports."}',
   false, 40);

-- ---------------------------------------------------------------------
-- organization_modules (qué tiene contratado cada organización)
-- ---------------------------------------------------------------------
create table public.organization_modules (
  organization_id uuid not null references public.organizations (id) on delete cascade,
  module_key text not null references public.modules (key),
  seats int not null default 1 check (seats >= 0),
  status public.module_status not null,
  source public.module_source not null,
  trial_ends_at timestamptz,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  stripe_subscription_item_id text unique,
  stripe_price_id text,
  unit_amount_cents int,          -- precio por asiento y mes (para MRR)
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (organization_id, module_key)
);

create index organization_modules_status_idx on public.organization_modules (status);

create trigger organization_modules_updated_at before update on public.organization_modules
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- stripe_events (idempotencia de webhooks)
-- ---------------------------------------------------------------------
create table public.stripe_events (
  event_id text primary key,
  type text not null,
  processed_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- admin_notifications (avisos al superadmin; bandeja de salida de emails)
-- ---------------------------------------------------------------------
create table public.admin_notifications (
  id uuid primary key default gen_random_uuid(),
  type public.admin_notification_type not null,
  organization_id uuid references public.organizations (id) on delete set null,
  payload jsonb not null default '{}'::jsonb,
  read_at timestamptz,
  emailed_at timestamptz,
  pushed_at timestamptz,
  created_at timestamptz not null default now()
);

create index admin_notifications_unread_idx on public.admin_notifications (created_at desc) where read_at is null;
create index admin_notifications_pending_email_idx on public.admin_notifications (created_at) where emailed_at is null;

-- ---------------------------------------------------------------------
-- audit_log
-- ---------------------------------------------------------------------
create table public.audit_log (
  id bigint generated always as identity primary key,
  actor_user_id uuid references auth.users (id) on delete set null,
  organization_id uuid references public.organizations (id) on delete set null,
  action text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index audit_log_org_idx on public.audit_log (organization_id, created_at desc);
create index audit_log_created_idx on public.audit_log (created_at desc);
create index audit_log_action_idx on public.audit_log (action);

-- ---------------------------------------------------------------------
-- push_subscriptions (Web Push del superadmin)
-- ---------------------------------------------------------------------
create table public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  created_at timestamptz not null default now()
);
