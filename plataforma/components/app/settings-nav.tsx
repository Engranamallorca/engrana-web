"use client";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function SettingsNav({ slug }: { slug: string }) {
  const t = useTranslations();
  const pathname = usePathname();
  const items = [
    { href: `/${slug}/settings`, label: t("settings.organization") },
    { href: `/${slug}/settings/members`, label: t("settings.members") },
    { href: "/account", label: t("settings.myAccount") },
  ];
  return (
    <nav className="flex gap-4 border-b px-6" aria-label={t("nav.settings")}>
      {items.map((i) => (
        <Link
          key={i.href}
          href={i.href}
          aria-current={pathname === i.href ? "page" : undefined}
          className={cn(
            "-mb-px border-b-2 border-transparent pb-2 text-[13px] text-muted-foreground hover:text-foreground",
            pathname === i.href && "border-primary text-foreground",
          )}
        >
          {i.label}
        </Link>
      ))}
    </nav>
  );
}
