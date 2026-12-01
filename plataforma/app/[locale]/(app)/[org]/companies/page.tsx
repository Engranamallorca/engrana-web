import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/app/page-header";
import { CompaniesView } from "@/components/app/crm/companies-view";
import { requireUsableOrg } from "@/lib/org-context";
import { loadCompanies, loadContacts, loadMembers } from "@/lib/crm-data";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("nav.companies") };
}

export default async function CompaniesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; org: string }>;
  searchParams: Promise<{ open?: string }>;
}) {
  const { locale, org } = await params;
  setRequestLocale(locale);
  const ctx = await requireUsableOrg(org);
  const [t, companies, contacts, members, { open }] = await Promise.all([
    getTranslations(),
    loadCompanies(ctx.org.id),
    loadContacts(ctx.org.id),
    loadMembers(ctx.org.id),
    searchParams,
  ]);
  const canWrite = !ctx.supportMode && ctx.entitlements.canUseApp;
  return (
    <>
      <PageHeader title={t("nav.companies")} description={t("companies.subtitle")} />
      <CompaniesView
        key={open ?? "list"}
        slug={org}
        companies={companies}
        contacts={contacts}
        members={Object.fromEntries(members.map((m) => [m.user_id, m.name]))}
        perms={{
          canWrite,
          canDelete: canWrite && ["owner", "admin", "manager"].includes(ctx.role ?? ""),
        }}
        defaultCountry={ctx.org.country}
        initialOpenId={open}
      />
    </>
  );
}
