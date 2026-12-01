import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/app/page-header";
import { ContactsView } from "@/components/app/crm/contacts-view";
import { requireUsableOrg } from "@/lib/org-context";
import { loadCompanies, loadContacts } from "@/lib/crm-data";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("nav.contacts") };
}

export default async function ContactsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; org: string }>;
  searchParams: Promise<{ open?: string }>;
}) {
  const { locale, org } = await params;
  setRequestLocale(locale);
  const ctx = await requireUsableOrg(org);
  const [t, contacts, companies, { open }] = await Promise.all([
    getTranslations(),
    loadContacts(ctx.org.id),
    loadCompanies(ctx.org.id),
    searchParams,
  ]);
  const canWrite = !ctx.supportMode && ctx.entitlements.canUseApp;
  return (
    <>
      <PageHeader title={t("nav.contacts")} description={t("contacts.subtitle")} />
      <ContactsView
        key={open ?? "list"}
        slug={org}
        contacts={contacts}
        companies={companies.map((c) => ({ id: c.id, name: c.name }))}
        perms={{
          canWrite,
          canDelete: canWrite && ["owner", "admin", "manager"].includes(ctx.role ?? ""),
        }}
        initialOpenId={open}
      />
    </>
  );
}
