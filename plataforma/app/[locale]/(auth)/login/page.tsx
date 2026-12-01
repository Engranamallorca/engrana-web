import { getTranslations, setRequestLocale } from "next-intl/server";
import { LoginForm } from "@/components/app/auth-forms";
import { env } from "@/lib/env";
import { getUser, safeNext } from "@/lib/auth";
import { redirect } from "@/i18n/navigation";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("auth.login.title") };
}

export default async function LoginPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { next, error } = await searchParams;
  if (await getUser()) redirect({ href: safeNext(next, "/"), locale });
  const e = env();
  return (
    <LoginForm
      next={next ? safeNext(next) : undefined}
      google={e.AUTH_GOOGLE_ENABLED}
      microsoft={e.AUTH_MICROSOFT_ENABLED}
      initialError={error}
    />
  );
}
