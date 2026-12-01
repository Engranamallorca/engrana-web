"use server";

import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { getUser, requireSuperadmin } from "@/lib/auth";
import { endSupportSession, getSupportSession, startSupportSession } from "@/lib/support-mode";

/** "Entrar como este cliente": solo lectura, con banner y registro en audit_log. */
export async function enterSupportMode(organizationId: string) {
  const admin = await requireSuperadmin();
  const db = createAdminClient();
  const { data: org } = await db
    .from("organizations")
    .select("id, slug, name")
    .eq("id", organizationId)
    .single();
  if (!org) throw new Error("not_found");
  await startSupportSession(org.id, admin.id);
  await db.from("audit_log").insert({
    actor_user_id: admin.id,
    organization_id: org.id,
    action: "support.enter",
    details: { organization: org.name, mode: "read_only" },
  });
  redirect({ href: `/${org.slug}`, locale: await getLocale() });
}

export async function exitSupportMode() {
  const [user, session] = await Promise.all([getUser(), getSupportSession()]);
  await endSupportSession();
  if (user && session) {
    await createAdminClient().from("audit_log").insert({
      actor_user_id: user.id,
      organization_id: session.orgId,
      action: "support.exit",
      details: {},
    });
  }
  redirect({
    href: session ? `/admin/customers/${session.orgId}` : "/admin",
    locale: await getLocale(),
  });
}
