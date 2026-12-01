import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/app/page-header";
import { SettingsNav } from "@/components/app/settings-nav";
import { InvitationsTable, InviteForm, MembersTable } from "@/components/app/members";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUsableOrg } from "@/lib/org-context";
import { loadMembers } from "@/lib/crm-data";
import { createClient } from "@/lib/supabase/server";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("settings.members") };
}

export default async function MembersPage({
  params,
}: {
  params: Promise<{ locale: string; org: string }>;
}) {
  const { locale, org } = await params;
  setRequestLocale(locale);
  const ctx = await requireUsableOrg(org);
  const t = await getTranslations();
  const members = await loadMembers(ctx.org.id);
  const supabase = await createClient();
  const { data: invitations } = ctx.canManage
    ? await supabase
        .from("invitations")
        .select("id, email, role, expires_at")
        .eq("organization_id", ctx.org.id)
        .is("accepted_at", null)
        .order("created_at", { ascending: false })
    : { data: [] };
  const seats = ctx.entitlements.seats;

  return (
    <>
      <PageHeader title={t("nav.settings")} />
      <SettingsNav slug={org} />
      <div className="grid max-w-4xl gap-4 px-6 py-5">
        <Card>
          <CardHeader>
            <CardTitle>{t("settings.members")}</CardTitle>
            <CardDescription className="tabular">
              {t("billing.seatsUsage", { used: seats.used, limit: seats.limit })}
            </CardDescription>
          </CardHeader>
          {ctx.canManage ? (
            <CardContent className="border-b">
              <InviteForm slug={org} seats={seats} canManage={ctx.canManage} />
            </CardContent>
          ) : null}
          <MembersTable
            slug={org}
            members={members}
            currentUserId={ctx.userId}
            canManage={ctx.canManage}
            isOwner={ctx.role === "owner"}
          />
        </Card>
        {ctx.canManage && (invitations?.length ?? 0) > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>{t("members.pending")}</CardTitle>
            </CardHeader>
            <InvitationsTable slug={org} invitations={invitations ?? []} />
          </Card>
        ) : null}
      </div>
    </>
  );
}
