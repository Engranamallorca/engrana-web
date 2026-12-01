import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { ImportWizard } from "@/components/app/crm/import-wizard";
import { Alert } from "@/components/ui/alert";
import { Link } from "@/i18n/navigation";
import { requireUsableOrg } from "@/lib/org-context";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("companies.import.title") };
}

export default async function ImportPage({
  params,
}: {
  params: Promise<{ locale: string; org: string }>;
}) {
  const { locale, org } = await params;
  setRequestLocale(locale);
  const ctx = await requireUsableOrg(org);
  const t = await getTranslations();
  return (
    <>
      <div className="px-6 pt-4">
        <Link
          href={`/${org}/companies`}
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-[13px]"
        >
          <ArrowLeft className="size-4" /> {t("nav.companies")}
        </Link>
      </div>
      <PageHeader
        title={t("companies.import.title")}
        description={t("companies.import.subtitle")}
      />
      <div className="px-6 pb-10">
        {ctx.supportMode ? <Alert>{t("errors.readOnly")}</Alert> : <ImportWizard slug={org} />}
      </div>
    </>
  );
}
