"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Building2,
  ChevronsUpDown,
  CreditCard,
  KanbanSquare,
  Lock,
  Magnet,
  Menu,
  Plus,
  Settings,
  Users,
  X,
} from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { Brand } from "@/components/app/brand";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface SidebarProps {
  slug: string;
  orgName: string;
  orgs: Array<{ slug: string; name: string }>;
  modules: Array<{ key: string; route: string; enabled: boolean }>;
  canUseApp: boolean;
}

const MODULE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  captacion_reactivacion: Magnet,
  pipeline: KanbanSquare,
};

export function Sidebar(props: SidebarProps) {
  const [open, setOpen] = useState(false);
  const t = useTranslations();
  return (
    <>
      <button
        type="button"
        aria-label={t("nav.openMenu")}
        className="fixed top-2.5 left-3 z-40 rounded-md p-1.5 hover:bg-muted lg:hidden"
        onClick={() => setOpen(true)}
      >
        <Menu className="size-5" />
      </button>
      {open ? <div className="fixed inset-0 z-40 bg-black/20 lg:hidden" onClick={() => setOpen(false)} /> : null}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-60 flex-col border-r bg-surface transition-transform lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <button
          type="button"
          aria-label={t("common.close")}
          className="absolute top-3 right-2 rounded-md p-1 hover:bg-muted lg:hidden"
          onClick={() => setOpen(false)}
        >
          <X className="size-4" />
        </button>
        <SidebarContent {...props} onNavigate={() => setOpen(false)} />
      </aside>
    </>
  );
}

function SidebarContent({ slug, orgName, orgs, modules, canUseApp, onNavigate }: SidebarProps & { onNavigate: () => void }) {
  const t = useTranslations();
  const pathname = usePathname();
  const base = `/${slug}`;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const item = (href: string, label: string, Icon: React.ComponentType<{ className?: string }>, locked = false) => (
    <Link
      key={href}
      href={href}
      onClick={onNavigate}
      aria-current={isActive(href) ? "page" : undefined}
      className={cn(
        "flex h-8 items-center gap-2 rounded-md px-2 text-[13px] text-muted-foreground hover:bg-muted hover:text-foreground",
        isActive(href) && "bg-background font-medium text-foreground shadow-[0_0_0_1px_var(--border)]",
      )}
    >
      <Icon className="size-4 shrink-0" />
      <span className="flex-1 truncate">{label}</span>
      {locked ? <Lock className="size-3.5 text-muted-foreground" aria-label={t("nav.notContracted")} /> : null}
    </Link>
  );

  return (
    <div className="flex h-full flex-col gap-4 px-3 py-3">
      <div className="px-1 pt-0.5">
        <Brand className="text-[14px]" />
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger className="flex h-9 w-full items-center gap-2 rounded-md border bg-background px-2 text-left text-[13px] hover:bg-muted">
          <span className="grid size-5 place-items-center rounded-sm bg-muted text-[11px] font-semibold">
            {orgName.slice(0, 1).toUpperCase()}
          </span>
          <span className="flex-1 truncate font-medium">{orgName}</span>
          <ChevronsUpDown className="size-3.5 text-muted-foreground" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56">
          <DropdownMenuLabel>{t("nav.organizations")}</DropdownMenuLabel>
          {orgs.map((o) => (
            <DropdownMenuItem key={o.slug} asChild>
              <Link href={`/${o.slug}`}>{o.name}</Link>
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/onboarding">
              <Plus /> {t("nav.newOrganization")}
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {canUseApp ? (
        <nav className="grid gap-0.5" aria-label={t("nav.modules")}>
          <p className="px-2 pb-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{t("nav.modules")}</p>
          {modules.map((m) =>
            item(
              m.enabled ? `${base}/${m.route}` : `${base}/activate/${m.key}`,
              t(`modules.${m.key}.name`),
              MODULE_ICONS[m.key] ?? KanbanSquare,
              !m.enabled,
            ),
          )}
        </nav>
      ) : null}

      {canUseApp ? (
        <nav className="grid gap-0.5" aria-label={t("nav.data")}>
          <p className="px-2 pb-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{t("nav.data")}</p>
          {item(`${base}/companies`, t("nav.companies"), Building2)}
          {item(`${base}/contacts`, t("nav.contacts"), Users)}
        </nav>
      ) : null}

      <nav className="mt-auto grid gap-0.5" aria-label={t("nav.account")}>
        {canUseApp ? item(`${base}/settings`, t("nav.settings"), Settings) : null}
        {item(`${base}/billing`, t("nav.billing"), CreditCard)}
      </nav>
    </div>
  );
}
