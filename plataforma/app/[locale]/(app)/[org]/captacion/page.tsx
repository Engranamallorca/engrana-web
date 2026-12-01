import { getTranslations, setRequestLocale } from "next-intl/server";
import { EmptyState, PageHeader } from "@/components/app/page-header";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { requireModule } from "@/lib/org-context";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("modules.captacion_reactivacion.name") };
}

/** Módulo Captación y reactivación (fase 1: esqueleto). */
export default async function CaptacionPage({
  params,
}: {
  params: Promise<{ locale: string; org: string }>;
}) {
  const { locale, org } = await params;
  setRequestLocale(locale);
  const ctx = await requireModule(org, "captacion_reactivacion");
  const t = await getTranslations();
  return (
    <>
      <PageHeader
        title={t("modules.captacion_reactivacion.name")}
        description={t("modules.captacion_reactivacion.description")}
      />
      <EmptyState
        title={t("modules.captacion_reactivacion.emptyTitle")}
        description={t("modules.captacion_reactivacion.emptyDescription")}
        action={
          ctx.supportMode ? undefined : (
            <Link href={`/${org}/companies/import`} className={buttonVariants()}>
              {t("companies.import.cta")}
            </Link>
          )
        }
      />
    </>
  );
}
