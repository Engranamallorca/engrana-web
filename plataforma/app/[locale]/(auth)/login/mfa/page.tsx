import { getTranslations, setRequestLocale } from "next-intl/server";
import { MfaForm } from "@/components/app/auth-forms";
import { requireUser, safeNext } from "@/lib/auth";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("auth.mfa.title") };
}

export default async function MfaPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ next?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser();
  const { next } = await searchParams;
  return <MfaForm next={next ? safeNext(next) : undefined} />;
}
