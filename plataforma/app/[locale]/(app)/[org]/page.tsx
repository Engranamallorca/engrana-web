import { redirect } from "@/i18n/navigation";
import { MODULE_ROUTES } from "@/config/modules";
import { requireUsableOrg } from "@/lib/org-context";

export default async function OrgHome({
  params,
}: {
  params: Promise<{ locale: string; org: string }>;
}) {
  const { locale, org } = await params;
  const ctx = await requireUsableOrg(org);
  const first = ctx.entitlements.enabledModules[0];
  redirect({ href: first ? `/${org}/${MODULE_ROUTES[first]}` : `/${org}/companies`, locale });
}
