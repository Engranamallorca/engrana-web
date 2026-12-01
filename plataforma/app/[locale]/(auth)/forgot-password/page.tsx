import { getTranslations, setRequestLocale } from "next-intl/server";
import { ForgotPasswordForm } from "@/components/app/auth-forms";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("auth.forgot.title") };
}

export default async function ForgotPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  return <ForgotPasswordForm />;
}
