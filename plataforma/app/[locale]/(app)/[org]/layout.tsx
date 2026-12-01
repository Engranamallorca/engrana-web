import { setRequestLocale } from "next-intl/server";
import { Sidebar } from "@/components/app/sidebar";
import { CommandMenu } from "@/components/app/command-menu";
import { UserMenu } from "@/components/app/user-menu";
import { OrgBanners } from "@/components/app/banners";
import { getMyOrganizations, getProfile } from "@/lib/auth";
import { getOrgContext } from "@/lib/org-context";
import { MODULE_ROUTES, SELLABLE_MODULES } from "@/config/modules";

export default async function OrgLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; org: string }>;
}) {
  const { locale, org: slug } = await params;
  setRequestLocale(locale);
  const ctx = await getOrgContext(slug);
  const [profile, myOrgs] = await Promise.all([getProfile(), getMyOrganizations()]);

  const orgs = myOrgs.map((o) => ({ slug: o.slug, name: o.name }));
  if (ctx.supportMode) orgs.unshift({ slug: ctx.org.slug, name: ctx.org.name });

  // Módulos vendibles + los que tenga activos aunque no estén a la venta.
  const moduleKeys = [...new Set([...SELLABLE_MODULES, ...ctx.entitlements.enabledModules])];
  const modules = moduleKeys.map((key) => ({
    key,
    route: MODULE_ROUTES[key],
    enabled: ctx.entitlements.modules[key].enabled,
  }));

  return (
    <div className="min-h-dvh">
      <Sidebar
        slug={slug}
        orgName={ctx.org.name}
        orgs={orgs}
        modules={modules}
        canUseApp={ctx.entitlements.canUseApp}
      />
      <div className="flex min-h-dvh flex-col lg:pl-60">
        <OrgBanners ctx={ctx} />
        <header className="flex h-12 items-center gap-3 border-b px-4 pl-12 lg:pl-4">
          {ctx.entitlements.canUseApp ? <CommandMenu slug={slug} /> : <div className="flex-1" />}
          <div className="ml-auto">
            <UserMenu
              name={profile?.full_name ?? ""}
              email={profile?.email ?? ""}
              isSuperadmin={profile?.is_superadmin ?? false}
            />
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
