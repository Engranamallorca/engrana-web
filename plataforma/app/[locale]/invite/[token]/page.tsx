import { getTranslations, setRequestLocale } from "next-intl/server";
import { Brand } from "@/components/app/brand";
import { AcceptInvitationButton } from "@/components/app/accept-invitation";
import { Alert } from "@/components/ui/alert";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import { getUser } from "@/lib/auth";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("invite.title") };
}

export default async function InvitePage({
  params,
}: {
  params: Promise<{ locale: string; token: string }>;
}) {
  const { locale, token } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const supabase = await createClient();
  const { data: inv } = await supabase.rpc("get_invitation", { p_token: token }).maybeSingle();
  const user = await getUser();
  const next = `/${locale}/invite/${token}`;

  let body: React.ReactNode;
  if (!inv) body = <Alert variant="destructive">{t("errors.invitationNotFound")}</Alert>;
  else if (inv.accepted) body = <Alert>{t("errors.invitationUsed")}</Alert>;
  else if (new Date(inv.expires_at) < new Date())
    body = <Alert variant="destructive">{t("errors.invitationExpired")}</Alert>;
  else if (!user)
    body = (
      <div className="grid gap-2">
        <Link
          href={`/signup?next=${encodeURIComponent(next)}&email=${encodeURIComponent(inv.email)}`}
          className={buttonVariants()}
        >
          {t("invite.createAccount")}
        </Link>
        <Link
          href={`/login?next=${encodeURIComponent(next)}`}
          className={buttonVariants({ variant: "outline" })}
        >
          {t("invite.haveAccount")}
        </Link>
      </div>
    );
  else if (user.email?.toLowerCase() !== inv.email)
    body = <Alert variant="warning">{t("invite.wrongAccount", { email: inv.email })}</Alert>;
  else body = <AcceptInvitationButton token={token} />;

  return (
    <div className="bg-surface flex min-h-dvh flex-col">
      <header className="px-6 py-5">
        <Brand />
      </header>
      <main className="flex flex-1 justify-center px-4 pt-16">
        <div className="bg-background grid w-full max-w-sm gap-4 rounded-lg border p-6">
          <h1 className="text-lg font-semibold">{t("invite.title")}</h1>
          {inv ? (
            <p className="text-muted-foreground text-[13px]">
              {t("invite.description", {
                org: inv.organization_name,
                role: t(`roles.${inv.role}`),
              })}
            </p>
          ) : null}
          {body}
        </div>
      </main>
    </div>
  );
}
