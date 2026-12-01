import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/app/page-header";
import { PortalButton } from "@/components/app/portal-button";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { Link } from "@/i18n/navigation";
import { MODULE_KEYS, SELLABLE_MODULES } from "@/config/modules";
import { MODULE_PRICING } from "@/config/pricing";
import { getOrgContext } from "@/lib/org-context";
import { createClient } from "@/lib/supabase/server";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("billing.title") };
}

const STATUS_VARIANT = {
  active: "success",
  trialing: "primary",
  past_due: "warning",
  locked: "destructive",
  canceled: "default",
} as const;

/** Facturación: módulos, asientos, próximo cobro y acceso al Customer Portal. Visible aunque esté bloqueada. */
export default async function BillingPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; org: string }>;
  searchParams: Promise<{ checkout?: string; added?: string }>;
}) {
  const { locale, org } = await params;
  setRequestLocale(locale);
  const ctx = await getOrgContext(org);
  const t = await getTranslations();
  const format = await getFormatter();
  const { checkout, added } = await searchParams;
  const e = ctx.entitlements;

  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("organization_modules")
    .select(
      "module_key, seats, status, source, trial_ends_at, current_period_end, cancel_at_period_end, unit_amount_cents",
    )
    .eq("organization_id", ctx.org.id)
    .neq("status", "canceled");

  const modules = (rows ?? []).sort(
    (a, b) =>
      MODULE_KEYS.indexOf(a.module_key as never) - MODULE_KEYS.indexOf(b.module_key as never),
  );
  const monthly = modules
    .filter((m) => m.source === "stripe")
    .reduce((s, m) => s + (m.unit_amount_cents ?? 0) * m.seats, 0);
  const nextCharge = modules
    .filter((m) => m.source === "stripe" && m.current_period_end && !m.cancel_at_period_end)
    .map((m) => m.current_period_end!)
    .sort()[0];
  const money = (cents: number) =>
    format.number(cents / 100, { style: "currency", currency: "EUR" });
  const date = (iso: string) =>
    format.dateTime(new Date(iso), { dateStyle: "medium", timeZone: ctx.org.timezone });
  const notContracted = SELLABLE_MODULES.filter((k) => !e.modules[k].enabled && MODULE_PRICING[k]);

  return (
    <>
      <PageHeader title={t("billing.title")} description={t("billing.subtitle")} />
      <div className="grid max-w-4xl gap-4 px-6 pb-10">
        {checkout === "success" ? (
          <Alert variant="success">{t("billing.checkoutSuccess")}</Alert>
        ) : null}
        {added ? (
          <Alert variant="success">
            {t("billing.moduleAdded", { module: t(`modules.${added}.name`) })}
          </Alert>
        ) : null}

        {e.access === "locked" ? (
          <Card className="border-destructive/40">
            <CardHeader>
              <CardTitle>{t("billing.locked.title")}</CardTitle>
              <CardDescription>{t("billing.locked.description")}</CardDescription>
            </CardHeader>
            <CardContent>
              {ctx.canManage ? (
                <PortalButton slug={org} label={t("billing.locked.pay")} />
              ) : (
                <p className="text-muted-foreground text-[13px]">{t("billing.askOwner")}</p>
              )}
            </CardContent>
          </Card>
        ) : null}
        {e.access === "canceled" ? <Alert>{t("billing.canceledInfo")}</Alert> : null}

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div className="grid gap-1">
              <CardTitle>{t("billing.summary")}</CardTitle>
              <CardDescription>
                {t("billing.seatsUsage", { used: e.seats.used, limit: e.seats.limit })}
              </CardDescription>
            </div>
            {ctx.canManage && ctx.org.stripe_customer_id ? (
              <PortalButton slug={org} variant="outline" />
            ) : null}
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-muted-foreground text-xs">{t("billing.status")}</p>
              <p className="mt-1 text-[14px] font-medium">{t(`billing.access.${e.access}`)}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">{t("billing.monthly")}</p>
              <p className="tabular mt-1 text-[14px] font-medium">
                {money(monthly)}{" "}
                <span className="text-muted-foreground text-xs font-normal">
                  {t("billing.plusVat")}
                </span>
              </p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">{t("billing.nextCharge")}</p>
              <p className="tabular mt-1 text-[14px] font-medium">
                {nextCharge ? date(nextCharge) : "—"}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("billing.modules")}</CardTitle>
          </CardHeader>
          {modules.length === 0 ? (
            <CardContent>
              <p className="text-muted-foreground text-[13px]">{t("billing.noModules")}</p>
            </CardContent>
          ) : (
            <Table>
              <THead>
                <TR>
                  <TH>{t("billing.module")}</TH>
                  <TH className="text-right">{t("billing.seats")}</TH>
                  <TH>{t("billing.status")}</TH>
                  <TH>{t("billing.renewal")}</TH>
                  <TH className="text-right">{t("billing.monthly")}</TH>
                </TR>
              </THead>
              <TBody>
                {modules.map((m) => (
                  <TR key={m.module_key}>
                    <TD className="font-medium">
                      {t(`modules.${m.module_key}.name`)}
                      {m.source === "manual" ? (
                        <Badge variant="outline" className="ml-2">
                          {t("billing.manual")}
                        </Badge>
                      ) : null}
                    </TD>
                    <TD className="text-right">{m.seats}</TD>
                    <TD>
                      <Badge variant={STATUS_VARIANT[m.status]}>
                        {t(`moduleStatus.${m.status}`)}
                      </Badge>
                    </TD>
                    <TD className="text-muted-foreground">
                      {m.status === "trialing" && m.trial_ends_at
                        ? t("billing.trialUntil", { date: date(m.trial_ends_at) })
                        : m.cancel_at_period_end && m.current_period_end
                          ? t("billing.endsOn", { date: date(m.current_period_end) })
                          : m.current_period_end
                            ? date(m.current_period_end)
                            : "—"}
                    </TD>
                    <TD className="text-right">
                      {m.source === "stripe" && m.unit_amount_cents !== null
                        ? money(m.unit_amount_cents * m.seats)
                        : "—"}
                    </TD>
                  </TR>
                ))}
              </TBody>
            </Table>
          )}
        </Card>

        {e.canUseApp && notContracted.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>{t("billing.moreModules")}</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2">
              {notContracted.map((k) => (
                <div key={k} className="flex items-center justify-between gap-4 text-[13px]">
                  <div>
                    <p className="font-medium">{t(`modules.${k}.name`)}</p>
                    <p className="text-muted-foreground">{t(`modules.${k}.description`)}</p>
                  </div>
                  <Link
                    href={`/${org}/activate/${k}`}
                    className={buttonVariants({ variant: "outline", size: "sm" })}
                  >
                    {t("billing.activate")}
                  </Link>
                </div>
              ))}
            </CardContent>
          </Card>
        ) : null}
        <p className="text-muted-foreground text-xs">{t("billing.invoicesNote")}</p>
      </div>
    </>
  );
}
