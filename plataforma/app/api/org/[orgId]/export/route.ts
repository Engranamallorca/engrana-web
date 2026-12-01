import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

/** Exportación RGPD de los datos de la organización (owner/admin). */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ orgId: string }> }) {
  const { orgId } = await params;
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { data: allowed } = await supabase.rpc("has_role", {
    org_id: orgId,
    roles: ["owner", "admin"],
  });
  if (!allowed) return NextResponse.json({ error: "forbidden" }, { status: 403 });

  const [org, members, companies, contacts] = await Promise.all([
    supabase
      .from("organizations")
      .select("id, name, slug, country, vat_id, timezone, locale, created_at")
      .eq("id", orgId)
      .single(),
    supabase
      .from("memberships")
      .select("role, created_at, profiles(full_name, email)")
      .eq("organization_id", orgId),
    supabase.from("companies").select("*").eq("organization_id", orgId),
    supabase.from("contacts").select("*").eq("organization_id", orgId),
  ]);

  await createAdminClient()
    .from("audit_log")
    .insert({
      actor_user_id: auth.user.id,
      organization_id: orgId,
      action: "data.exported",
      details: { companies: companies.data?.length ?? 0, contacts: contacts.data?.length ?? 0 },
    });

  const body = JSON.stringify(
    {
      exported_at: new Date().toISOString(),
      organization: org.data,
      members: members.data,
      companies: companies.data,
      contacts: contacts.data,
    },
    null,
    2,
  );
  return new NextResponse(body, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="engrana-${org.data?.slug ?? orgId}-${new Date().toISOString().slice(0, 10)}.json"`,
      "Cache-Control": "no-store",
    },
  });
}
