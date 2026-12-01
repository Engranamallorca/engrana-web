import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { computeAdminMetrics } from "@/lib/admin/metrics";
import { loadAdminData } from "@/lib/admin/data";
import { SELLABLE_MODULES } from "@/config/modules";

export default async function AdminSummary({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const [t, format, data] = await Promise.all([getTranslations(), getFormatter(), loadAdminData()]);
  const m = computeAdminMetrics(data);
  const money = (c: number) => format.number(c / 100, { style: "currency", currency: "EUR" });

  const stats: Array<[string, string]> = [
    [t("admin.metrics.mrr"), money(m.mrrCents)],
    [t("admin.metrics.active"), String(m.activeCustomers)],
    [t("admin.metrics.grace"), String(m.inGrace)],
    [t("admin.metrics.locked"), String(m.locked)],
    [t("admin.metrics.newThisMonth"), String(m.newThisMonth)],
    [t("admin.metrics.churnedThisMonth"), String(m.churnedThisMonth)],
  ];

  return (
    <>
      <PageHeader title={t("admin.nav.summary")} description={t("admin.summarySubtitle")} />
      <div className="grid gap-4 px-6">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {stats.map(([label, value]) => (
            <Card key={label}>
              <CardContent className="py-3">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="mt-1 text-[20px] font-semibold tabular">{value}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>{t("admin.metrics.byModule")}</CardTitle>
          </CardHeader>
          <Table>
            <THead>
              <TR>
                <TH className="pl-4">{t("billing.module")}</TH>
                <TH className="text-right">{t("billing.seats")}</TH>
                <TH className="text-right">{t("admin.metrics.mrr")}</TH>
              </TR>
            </THead>
            <TBody>
              {SELLABLE_MODULES.map((k) => (
                <TR key={k}>
                  <TD className="pl-4">{t(`modules.${k}.name`)}</TD>
                  <TD className="text-right">{m.seatsByModule[k]}</TD>
                  <TD className="text-right">{money(m.revenueByModule[k])}</TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </Card>
        <p className="text-xs text-muted-foreground">{t("admin.metrics.note")}</p>
      </div>
    </>
  );
}
