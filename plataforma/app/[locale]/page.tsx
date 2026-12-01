import { setRequestLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { getMyOrganizations, getProfile, getUser } from "@/lib/auth";

/** Entrada: login, onboarding o la primera organización del usuario. */
export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await getUser();
  if (!user) return redirect({ href: "/login", locale });
  const orgs = await getMyOrganizations();
  if (orgs.length > 0) return redirect({ href: `/${orgs[0]!.slug}`, locale });
  const profile = await getProfile();
  if (profile?.is_superadmin) return redirect({ href: "/admin", locale });
  return redirect({ href: "/onboarding", locale });
}
