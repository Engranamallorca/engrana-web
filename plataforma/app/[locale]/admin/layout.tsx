import { getTranslations, setRequestLocale } from "next-intl/server";
import { Brand } from "@/components/app/brand";
import { AdminNav } from "@/components/admin/admin-nav";
import { UserMenu } from "@/components/app/user-menu";
import { requireSuperadmin } from "@/lib/auth";
import { unreadNotificationsCount } from "@/lib/admin/data";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: { default: t("nav.admin"), template: `%s · ${t("nav.admin")}` } };
}

/** Panel de administración: solo is_superadmin (comprobado en servidor). */
export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const profile = await requireSuperadmin();
  const [t, unread] = await Promise.all([getTranslations(), unreadNotificationsCount()]);
  return (
    <div className="min-h-dvh">
      <aside className="bg-surface fixed inset-y-0 left-0 hidden w-56 flex-col gap-4 border-r px-3 py-3 lg:flex">
        <Brand className="px-1 text-[14px]" product={t("admin.brand")} />
        <AdminNav unread={unread} />
      </aside>
      <div className="flex min-h-dvh flex-col lg:pl-56">
        <header className="flex h-12 items-center gap-3 border-b px-4">
          <div className="lg:hidden">
            <AdminNav unread={unread} />
          </div>
          <div className="ml-auto">
            <UserMenu name={profile.full_name ?? ""} email={profile.email ?? ""} isSuperadmin />
          </div>
        </header>
        <main className="flex-1 pb-10">{children}</main>
      </div>
    </div>
  );
}
