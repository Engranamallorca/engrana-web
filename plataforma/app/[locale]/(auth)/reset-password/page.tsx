import { getTranslations, setRequestLocale } from "next-intl/server";
import { ResetPasswordForm } from "@/components/app/auth-forms";
import { requireUser } from "@/lib/auth";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("auth.reset.title") };
}

export default async function ResetPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  await requireUser("/reset-password");
  return <ResetPasswordForm />;
}
