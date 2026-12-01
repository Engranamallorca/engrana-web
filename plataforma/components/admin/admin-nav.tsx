"use client";

import { useTranslations } from "next-intl";
import { Bell, Building, History, LayoutDashboard } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function AdminNav({ unread }: { unread: number }) {
  const t = useTranslations();
  const pathname = usePathname();
  const items = [
    { href: "/admin", label: t("admin.nav.summary"), icon: LayoutDashboard, exact: true },
    { href: "/admin/customers", label: t("admin.nav.customers"), icon: Building },
    {
      href: "/admin/notifications",
      label: t("admin.nav.notifications"),
      icon: Bell,
      badge: unread,
    },
    { href: "/admin/audit", label: t("admin.nav.audit"), icon: History },
  ];
  return (
    <nav className="grid gap-0.5" aria-label={t("nav.admin")}>
      {items.map((i) => {
        const active = i.exact ? pathname === i.href : pathname.startsWith(i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "text-muted-foreground hover:bg-muted hover:text-foreground flex h-8 items-center gap-2 rounded-md px-2 text-[13px]",
              active &&
                "bg-background text-foreground font-medium shadow-[0_0_0_1px_var(--border)]",
            )}
          >
            <i.icon className="size-4" />
            <span className="flex-1">{i.label}</span>
            {i.badge ? (
              <span
                className="bg-primary text-primary-foreground tabular rounded-sm px-1.5 text-[11px] font-medium"
                aria-label={t("admin.unread", { n: i.badge })}
              >
                {i.badge}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
