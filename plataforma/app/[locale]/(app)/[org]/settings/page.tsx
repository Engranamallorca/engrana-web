import { getTranslations, setRequestLocale } from "next-intl/server";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { SettingsNav } from "@/components/app/settings-nav";
import { OrgSettingsForm } from "@/components/app/org-settings-form";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUsableOrg } from "@/lib/org-context";
import { countryOptions, timezoneOptions } from "@/config/countries";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("nav.settings") };
}

export default async function SettingsPage({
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
      <PageHeader title={t("nav.settings")} />
      <SettingsNav slug={org} />
      <div className="grid max-w-3xl gap-4 px-6 py-5">
        <Card>
          <CardHeader>
            <CardTitle>{t("settings.organization")}</CardTitle>
            {!ctx.canManage ? <CardDescription>{t("settings.onlyAdmins")}</CardDescription> : null}
          </CardHeader>
          <CardContent>
            <OrgSettingsForm
              slug={org}
              org={ctx.org}
              countries={countryOptions(locale)}
              timezones={timezoneOptions()}
              disabled={!ctx.canManage}
            />
          </CardContent>
        </Card>
        {ctx.canManage ? (
          <Card>
            <CardHeader>
              <CardTitle>{t("settings.export.title")}</CardTitle>
              <CardDescription>{t("settings.export.description")}</CardDescription>
            </CardHeader>
            <CardContent>
              <a
                href={`/api/org/${ctx.org.id}/export`}
                className={buttonVariants({ variant: "outline" })}
              >
                <Download /> {t("settings.export.button")}
              </a>
            </CardContent>
          </Card>
        ) : null}
      </div>
    </>
  );
}
