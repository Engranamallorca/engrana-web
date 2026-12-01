import { getTranslations, setRequestLocale } from "next-intl/server";
import { SignupForm } from "@/components/app/auth-forms";
import { getUser, safeNext } from "@/lib/auth";
import { redirect } from "@/i18n/navigation";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("auth.signup.title") };
}

export default async function SignupPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ next?: string; email?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { next, email } = await searchParams;
  if (await getUser()) redirect({ href: safeNext(next, "/onboarding"), locale });
  return <SignupForm next={next ? safeNext(next) : undefined} email={email} />;
}
