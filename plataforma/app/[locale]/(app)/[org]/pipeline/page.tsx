import { getTranslations, setRequestLocale } from "next-intl/server";
import { EmptyState, PageHeader } from "@/components/app/page-header";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { requireModule } from "@/lib/org-context";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("modules.pipeline.name") };
}

/** Módulo Pipeline (fase 1: esqueleto). */
export default async function PipelinePage({
  params,
}: {
  params: Promise<{ locale: string; org: string }>;
}) {
  const { locale, org } = await params;
  setRequestLocale(locale);
  await requireModule(org, "pipeline");
  const t = await getTranslations();
  return (
    <>
      <PageHeader
        title={t("modules.pipeline.name")}
        description={t("modules.pipeline.description")}
      />
      <EmptyState
        title={t("modules.pipeline.emptyTitle")}
        description={t("modules.pipeline.emptyDescription")}
        action={
          <Link href={`/${org}/companies`} className={buttonVariants({ variant: "outline" })}>
            {t("modules.pipeline.emptyAction")}
          </Link>
        }
      />
    </>
  );
}
