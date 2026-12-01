import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/app/page-header";
import { CustomersTable } from "@/components/admin/customers-table";
import { buildCustomerRows, loadAdminData } from "@/lib/admin/data";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("admin.nav.customers") };
}

export default async function AdminCustomers({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const [t, data] = await Promise.all([getTranslations(), loadAdminData()]);
  return (
    <>
      <PageHeader title={t("admin.nav.customers")} />
      <CustomersTable rows={buildCustomerRows(data)} />
    </>
  );
}
