-- =====================================================================
-- Engrana · 0004 · Empresas y contactos (compartidos por todos los
-- módulos). Un contacto es un único registro por organización.
-- =====================================================================

create type public.consent_basis as enum (
  'legitimate_interest', 'consent', 'contract', 'public_source', 'other'
);

-- Normaliza NIF/CIF/VAT: mayúsculas, solo letras y números.
create or replace function public.normalize_tax_id(v text)
returns text
language sql
immutable
set search_path = ''
as $$
  select nullif(upper(regexp_replace(coalesce(v, ''), '[^A-Za-z0-9]', '', 'g')), '');
$$;

-- Dominio a partir de una web o un email ("https://www.acme.es/x" → "acme.es").
create or replace function public.normalize_domain(v text)
returns text
language sql
immutable
set search_path = ''
as $$
  select nullif(
    regexp_replace(
      regexp_replace(
        regexp_replace(lower(trim(coalesce(v, ''))), '^[a-z]+://', ''),
        '^(www\.|[^@]*@)', ''),
      '[/:?#].*$', ''),
    '');
$$;

-- ---------------------------------------------------------------------
-- companies
-- ---------------------------------------------------------------------
create table public.companies (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 200),
  tax_id text,
  tax_id_normalized text generated always as (public.normalize_tax_id(tax_id)) stored,
  website text,
  domain text generated always as (public.normalize_domain(website)) stored,
  region text,                  -- provincia / región
  country char(2) check (country is null or country ~ '^[A-Z]{2}$'),
  sector text,
  phone text,
  phone_normalized text,        -- E.164, lo calcula la app (libphonenumber)
  email text,
  email_normalized text generated always as (nullif(lower(trim(email)), '')) stored,
  owner_user_id uuid references auth.users (id) on delete set null,
  source text,                  -- origen del dato (RGPD)
  consent_basis public.consent_basis,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger companies_updated_at before update on public.companies
  for each row execute function public.set_updated_at();

create index companies_org_idx on public.companies (organization_id, created_at desc);
create index companies_org_name_idx on public.companies (organization_id, lower(name));
create index companies_org_domain_idx on public.companies (organization_id, domain) where domain is not null;
create unique index companies_org_tax_id_uq on public.companies (organization_id, tax_id_normalized)
  where tax_id_normalized is not null;
create unique index companies_org_email_uq on public.companies (organization_id, email_normalized)
  where email_normalized is not null;
create unique index companies_org_phone_uq on public.companies (organization_id, phone_normalized)
  where phone_normalized is not null;

-- ---------------------------------------------------------------------
-- contacts
-- ---------------------------------------------------------------------
create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  company_id uuid references public.companies (id) on delete set null,
  name text not null check (char_length(name) between 1 and 200),
  email text,
  email_normalized text generated always as (nullif(lower(trim(email)), '')) stored,
  phone text,
  phone_normalized text,
  role text,                    -- cargo
  source text,
  consent_basis public.consent_basis,
  unsubscribed_at timestamptz,  -- baja de comunicaciones comerciales (RGPD)
  owner_user_id uuid references auth.users (id) on delete set null,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger contacts_updated_at before update on public.contacts
  for each row execute function public.set_updated_at();

create index contacts_org_idx on public.contacts (organization_id, created_at desc);
create index contacts_company_idx on public.contacts (company_id);
create index contacts_org_name_idx on public.contacts (organization_id, lower(name));
create unique index contacts_org_email_uq on public.contacts (organization_id, email_normalized)
  where email_normalized is not null;
create unique index contacts_org_phone_uq on public.contacts (organization_id, phone_normalized)
  where phone_normalized is not null;

-- La empresa de un contacto debe ser de la misma organización.
create or replace function public.check_contact_company_org()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.company_id is not null and not exists (
    select 1 from public.companies c where c.id = new.company_id and c.organization_id = new.organization_id
  ) then
    raise exception 'company_other_organization' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger contacts_company_org before insert or update of company_id, organization_id on public.contacts
  for each row execute function public.check_contact_company_org();

-- ---------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------
alter table public.companies enable row level security;
alter table public.contacts enable row level security;

revoke all on public.companies from anon;
revoke all on public.contacts from anon;

create policy companies_select on public.companies for select to authenticated
  using ((select public.is_member(organization_id)) or (select public.is_superadmin()));
create policy companies_insert on public.companies for insert to authenticated
  with check ((select public.org_writable(organization_id)));
create policy companies_update on public.companies for update to authenticated
  using ((select public.org_writable(organization_id)))
  with check ((select public.org_writable(organization_id)));
create policy companies_delete on public.companies for delete to authenticated
  using (
    (select public.org_writable(organization_id))
    and (select public.has_role(organization_id, array['owner', 'admin', 'manager']::public.member_role[]))
  );

create policy contacts_select on public.contacts for select to authenticated
  using ((select public.is_member(organization_id)) or (select public.is_superadmin()));
create policy contacts_insert on public.contacts for insert to authenticated
  with check ((select public.org_writable(organization_id)));
create policy contacts_update on public.contacts for update to authenticated
  using ((select public.org_writable(organization_id)))
  with check ((select public.org_writable(organization_id)));
create policy contacts_delete on public.contacts for delete to authenticated
  using (
    (select public.org_writable(organization_id))
    and (select public.has_role(organization_id, array['owner', 'admin', 'manager']::public.member_role[]))
  );
