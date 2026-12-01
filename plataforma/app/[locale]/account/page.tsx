import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { Brand } from "@/components/app/brand";
import { ChangePasswordForm, ProfileForm, TwoFactorSettings } from "@/components/app/account-forms";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { getMyOrganizations, getProfile, requireAal, requireUser } from "@/lib/auth";
import { signOut } from "@/lib/actions/auth";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("account.title") };
}

/** Ajustes de la cuenta del usuario (accesible aunque la organización esté bloqueada). */
export default async function AccountPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser("/account");
  await requireAal("/account");
  const [t, profile, orgs] = await Promise.all([
    getTranslations(),
    getProfile(),
    getMyOrganizations(),
  ]);

  return (
    <div className="bg-surface min-h-dvh">
      <header className="bg-background flex items-center justify-between border-b px-6 py-3">
        <Brand />
        <form action={signOut}>
          <Button variant="ghost" size="sm" type="submit">
            {t("nav.signOut")}
          </Button>
        </form>
      </header>
      <main className="mx-auto grid max-w-3xl gap-4 px-4 py-6">
        <Link
          href="/"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-[13px]"
        >
          <ArrowLeft className="size-4" /> {t("common.back")}
        </Link>
        <h1 className="text-lg font-semibold">{t("account.title")}</h1>
        <Card>
          <CardHeader>
            <CardTitle>{t("account.profile")}</CardTitle>
          </CardHeader>
          <CardContent>
            <ProfileForm
              fullName={profile?.full_name ?? ""}
              locale={profile?.locale ?? locale}
              email={user.email ?? ""}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{t("account.security")}</CardTitle>
            <CardDescription>{t("account.twoFactor.description")}</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <TwoFactorSettings />
            <ChangePasswordForm />
          </CardContent>
        </Card>
        {orgs.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>{t("account.organizations")}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="divide-y">
                {orgs.map((o) => (
                  <li key={o.id} className="flex items-center justify-between py-2 text-[13px]">
                    <Link href={`/${o.slug}`} className="font-medium hover:underline">
                      {o.name}
                    </Link>
                    <span className="text-muted-foreground">{t(`roles.${o.role}`)}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ) : null}
      </main>
    </div>
  );
}
