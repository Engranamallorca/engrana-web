import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { CompanyRow, ContactRow } from "@/components/app/crm/types";

// TODO: paginación en servidor cuando una cuenta supere ~5.000 registros.
const LIMIT = 5000;

export async function loadCompanies(orgId: string): Promise<CompanyRow[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("companies")
    .select(
      "id, name, tax_id, website, domain, region, country, sector, phone, email, source, consent_basis, owner_user_id, created_at",
    )
    .eq("organization_id", orgId)
    .order("name")
    .limit(LIMIT);
  return data ?? [];
}

export async function loadContacts(orgId: string): Promise<ContactRow[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("contacts")
    .select(
      "id, name, company_id, email, phone, role, source, consent_basis, unsubscribed_at, created_at, companies(name)",
    )
    .eq("organization_id", orgId)
    .order("name")
    .limit(LIMIT);
  return (data ?? []).map(({ companies, ...c }) => ({
    ...c,
    company_name: companies?.name ?? null,
  }));
}

export async function loadMembers(orgId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("memberships")
    .select("id, role, user_id, created_at, profiles(full_name, email)")
    .eq("organization_id", orgId)
    .order("created_at");
  return (data ?? []).map((m) => ({
    id: m.id,
    role: m.role,
    user_id: m.user_id,
    created_at: m.created_at,
    name: m.profiles?.full_name ?? m.profiles?.email ?? "",
    email: m.profiles?.email ?? "",
  }));
}
