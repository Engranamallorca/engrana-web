import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/app/page-header";
import { NotificationsList } from "@/components/admin/notifications-list";
import { createAdminClient } from "@/lib/supabase/admin";
import { notificationSubject } from "@/lib/notifications/format";
import type { NotificationPayload } from "@/lib/billing/types";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("admin.nav.notifications") };
}

export default async function AdminNotifications({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const t = await getTranslations();
  const { data } = await createAdminClient()
    .from("admin_notifications")
    .select("id, type, organization_id, payload, read_at, created_at")
    .order("created_at", { ascending: false })
    .limit(200);
  const items = (data ?? []).map((n) => ({
    id: n.id,
    type: n.type,
    organization_id: n.organization_id,
    read_at: n.read_at,
    created_at: n.created_at,
    subject: notificationSubject(n.type, n.payload as unknown as NotificationPayload),
  }));
  return (
    <>
      <PageHeader title={t("admin.nav.notifications")} />
      <NotificationsList items={items} />
    </>
  );
}
