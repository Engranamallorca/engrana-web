import { getTranslations, setRequestLocale } from "next-intl/server";
import { Brand } from "@/components/app/brand";
import { OnboardingForm } from "@/components/app/onboarding-form";
import { requireAal, requireUser } from "@/lib/auth";
import { countryOptions, timezoneOptions } from "@/config/countries";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("onboarding.title") };
}

export default async function OnboardingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser("/onboarding");
  await requireAal("/onboarding");
  const t = await getTranslations();
  return (
    <div className="bg-surface flex min-h-dvh flex-col">
      <header className="px-6 py-5">
        <Brand />
      </header>
      <main className="flex flex-1 justify-center px-4 pt-8 pb-16 sm:pt-16">
        <div className="bg-background w-full max-w-md rounded-lg border p-6">
          <h1 className="text-lg font-semibold">{t("onboarding.title")}</h1>
          <p className="text-muted-foreground mt-1 mb-5 text-[13px]">{t("onboarding.subtitle")}</p>
          <OnboardingForm countries={countryOptions(locale)} timezones={timezoneOptions()} />
        </div>
      </main>
    </div>
  );
}
