import { notFound } from "next/navigation";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { CustomerHeaderActions, ModuleRowActions } from "@/components/admin/customer-actions";
import { ORG_STATUS_VARIANT } from "@/components/admin/customers-table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { Link } from "@/i18n/navigation";
import { MODULE_KEYS } from "@/config/modules";
import { computeEntitlements, type OrgModuleRow } from "@/lib/entitlements-core";
import { monthlyFeeCents } from "@/lib/admin/metrics";
import { createAdminClient } from "@/lib/supabase/admin";
import { isLiveKey, stripeDashboardUrl } from "@/lib/stripe/client";

export default async function AdminCustomerDetail({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const [t, format] = await Promise.all([getTranslations(), getFormatter()]);
  const db = createAdminClient();
  const [{ data: org }, { data: modules }, { data: members }, { data: log }] = await Promise.all([
    db.from("organizations").select("*").eq("id", id).maybeSingle(),
    db.from("organization_modules").select("*").eq("organization_id", id),
    db
      .from("memberships")
      .select("role, created_at, profiles(full_name, email)")
      .eq("organization_id", id)
      .order("created_at"),
    db
      .from("audit_log")
      .select("id, action, details, created_at, actor_user_id")
      .eq("organization_id", id)
      .order("created_at", { ascending: false })
      .limit(30),
  ]);
  if (!org) notFound();

  const ent = computeEntitlements({
    org,
    modules: (modules ?? []) as OrgModuleRow[],
    seatsUsed: members?.length ?? 0,
  });
  const money = (c: number) => format.number(c / 100, { style: "currency", currency: "EUR" });
  const date = (iso: string | null) => (iso ? format.dateTime(new Date(iso), "short") : "—");
  const monthly = monthlyFeeCents(org.id, (modules ?? []) as never, org);

  return (
    <>
      <div className="px-6 pt-4">
        <Link
          href="/admin/customers"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-[13px]"
        >
          <ArrowLeft className="size-4" /> {t("admin.nav.customers")}
        </Link>
      </div>
      <PageHeader
        title={org.name}
        description={`${org.slug} · ${org.country}${org.vat_id ? ` · ${org.vat_id}` : ""}`}
        actions={
          <CustomerHeaderActions
            orgId={org.id}
            orgName={org.name}
            locked={org.status === "locked"}
            hasSubscription={Boolean(org.stripe_subscription_id)}
            stripeUrl={
              org.stripe_customer_id
                ? stripeDashboardUrl(`/customers/${org.stripe_customer_id}`, isLiveKey())
                : null
            }
          />
        }
      />
      <div className="grid gap-4 px-6">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {(
            [
              [
                t("billing.status"),
                <Badge key="s" variant={ORG_STATUS_VARIANT[org.status]}>
                  {t(`orgStatus.${org.status}`)}
                </Badge>,
              ],
              [t("admin.customers.monthly"), money(monthly)],
              [t("admin.customers.graceUntil"), date(org.grace_until)],
              [t("admin.customers.since"), date(org.created_at)],
            ] as Array<[string, React.ReactNode]>
          ).map(([label, value]) => (
            <Card key={label}>
              <CardContent className="py-3">
                <p className="text-muted-foreground text-xs">{label}</p>
                <div className="tabular mt-1 text-[15px] font-medium">{value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t("billing.modules")}</CardTitle>
          </CardHeader>
          <Table>
            <THead>
              <TR>
                <TH className="pl-4">{t("billing.module")}</TH>
                <TH>{t("billing.status")}</TH>
                <TH>{t("admin.customers.source")}</TH>
                <TH className="text-right">{t("billing.seats")}</TH>
                <TH>{t("billing.renewal")}</TH>
                <TH />
              </TR>
            </THead>
            <TBody>
              {MODULE_KEYS.map((k) => {
                const m = ent.modules[k];
                return (
                  <TR key={k}>
                    <TD className="pl-4 font-medium">{t(`modules.${k}.name`)}</TD>
                    <TD>
                      {m.status ? (
                        <Badge variant={m.enabled ? "success" : "default"}>
                          {t(`moduleStatus.${m.status}`)}
                        </Badge>
                      ) : (
                        <span className="text-muted-foreground">
                          {t("admin.customers.notContracted")}
                        </span>
                      )}
                    </TD>
                    <TD className="text-muted-foreground">
                      {m.source ? t(`admin.source.${m.source}`) : "—"}
                    </TD>
                    <TD className="text-right">{m.seats || "—"}</TD>
                    <TD className="text-muted-foreground">
                      {m.status === "trialing"
                        ? t("billing.trialUntil", { date: date(m.trialEndsAt) })
                        : date(m.currentPeriodEnd)}
                    </TD>
                    <TD>
                      <ModuleRowActions
                        orgId={org.id}
                        moduleKey={k}
                        moduleName={t(`modules.${k}.name`)}
                        enabled={m.enabled}
                        source={m.source}
                        seats={m.seats}
                      />
                    </TD>
                  </TR>
                );
              })}
            </TBody>
          </Table>
        </Card>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>{t("settings.members")}</CardTitle>
            </CardHeader>
            <Table>
              <TBody>
                {(members ?? []).map((m, i) => (
                  <TR key={i}>
                    <TD className="pl-4">{m.profiles?.full_name ?? "—"}</TD>
                    <TD className="text-muted-foreground">{m.profiles?.email}</TD>
                    <TD>{t(`roles.${m.role}`)}</TD>
                  </TR>
                ))}
              </TBody>
            </Table>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{t("admin.nav.audit")}</CardTitle>
            </CardHeader>
            <ul className="divide-y text-[13px]">
              {(log ?? []).map((l) => (
                <li key={l.id} className="flex gap-3 px-4 py-2">
                  <span className="text-muted-foreground tabular w-28 shrink-0">
                    {date(l.created_at)}
                  </span>
                  <span className="font-mono text-xs">{l.action}</span>
                </li>
              ))}
              {(log ?? []).length === 0 ? (
                <li className="text-muted-foreground px-4 py-3">{t("admin.audit.empty")}</li>
              ) : null}
            </ul>
            <CardContent>
              <Link
                href={`/admin/audit?org=${org.id}`}
                className="text-primary text-[13px] hover:underline"
              >
                {t("admin.audit.viewAll")}
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
