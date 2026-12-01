import { notFound } from "next/navigation";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { Lock } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { ActivateModuleForm } from "@/components/app/activate-module";
import { Alert } from "@/components/ui/alert";
import { Card, CardContent } from "@/components/ui/card";
import { redirect } from "@/i18n/navigation";
import { isModuleKey, MODULE_ROUTES } from "@/config/modules";
import { MODULE_PRICING } from "@/config/pricing";
import { requireUsableOrg } from "@/lib/org-context";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("activate.title") };
}

/** Página "Activar módulo": descripción, precio por comercial y compra. */
export default async function ActivateModulePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; org: string; module: string }>;
  searchParams: Promise<{ checkout?: string }>;
}) {
  const { locale, org, module } = await params;
  setRequestLocale(locale);
  if (!isModuleKey(module)) notFound();
  const ctx = await requireUsableOrg(org);
  if (ctx.entitlements.modules[module].enabled)
    redirect({ href: `/${org}/${MODULE_ROUTES[module]}`, locale });

  const t = await getTranslations();
  const format = await getFormatter();
  const pricing = MODULE_PRICING[module];
  const { checkout } = await searchParams;

  return (
    <>
      <PageHeader title={t(`modules.${module}.name`)} description={t("activate.subtitle")} />
      <div className="grid max-w-3xl gap-4 px-6 pb-10">
        {checkout === "canceled" ? <Alert>{t("activate.checkoutCanceled")}</Alert> : null}
        <Card>
          <CardContent className="grid gap-5 py-5">
            <div className="flex items-start gap-3">
              <Lock className="text-muted-foreground mt-0.5 size-4" />
              <div className="grid gap-1">
                <p className="text-[14px] font-medium">{t("activate.notContracted")}</p>
                <p className="text-muted-foreground max-w-prose text-[13px]">
                  {t(`modules.${module}.longDescription`)}
                </p>
              </div>
            </div>
            {pricing ? (
              <>
                <p className="tabular text-[13px]">
                  <span className="text-[20px] font-semibold">
                    {format.number(pricing.monthlyPerSeatCents / 100, {
                      style: "currency",
                      currency: "EUR",
                    })}
                  </span>{" "}
                  <span className="text-muted-foreground">{t("activate.perSeatMonth")}</span>
                </p>
                {ctx.canManage ? (
                  <ActivateModuleForm
                    slug={org}
                    moduleKey={module}
                    unitAmountCents={pricing.monthlyPerSeatCents}
                    defaultSeats={Math.max(1, ctx.entitlements.seats.used)}
                    hasSubscription={Boolean(ctx.org.stripe_subscription_id)}
                  />
                ) : (
                  <Alert>{ctx.supportMode ? t("errors.readOnly") : t("activate.askAdmin")}</Alert>
                )}
              </>
            ) : (
              <Alert>{t("activate.comingSoon")}</Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
