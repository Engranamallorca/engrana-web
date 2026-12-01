import { getFormatter, getTranslations } from "next-intl/server";
import { AlertTriangle, Eye, Lock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { exitSupportMode } from "@/lib/actions/support";
import type { OrgContext } from "@/lib/org-context";

/** Avisos fijos arriba: modo soporte, impago en gracia, bloqueo. */
export async function OrgBanners({ ctx }: { ctx: OrgContext }) {
  const t = await getTranslations();
  const format = await getFormatter();
  const e = ctx.entitlements;
  const slug = ctx.org.slug;

  return (
    <div className="sticky top-0 z-30">
      {ctx.supportMode ? (
        <div role="status" className="flex items-center gap-2 bg-foreground px-4 py-1.5 text-[13px] text-background">
          <Eye className="size-4" />
          <span className="flex-1">{t("banners.support", { org: ctx.org.name })}</span>
          <form action={exitSupportMode}>
            <button type="submit" className="rounded-sm border border-background/30 px-2 py-0.5 text-xs hover:bg-background/10">
              {t("banners.exitSupport")}
            </button>
          </form>
        </div>
      ) : null}
      {e.inGrace && e.graceUntil ? (
        <div role="alert" className="flex items-center gap-2 border-b border-warning/30 bg-warning-soft px-4 py-1.5 text-[13px] text-warning">
          <AlertTriangle className="size-4 shrink-0" />
          <span className="flex-1">
            {t("banners.pastDue", { date: format.dateTime(new Date(e.graceUntil), { dateStyle: "long", timeZone: ctx.org.timezone }) })}
          </span>
          {ctx.canManage ? (
            <Link href={`/${slug}/billing`} className={buttonVariants({ size: "sm", variant: "outline" })}>
              {t("banners.updatePayment")}
            </Link>
          ) : null}
        </div>
      ) : null}
      {e.access === "locked" ? (
        <div role="alert" className="flex items-center gap-2 border-b border-destructive/30 bg-destructive-soft px-4 py-1.5 text-[13px] text-destructive">
          <Lock className="size-4 shrink-0" />
          <span className="flex-1">{t("banners.locked")}</span>
        </div>
      ) : null}
      {e.access === "canceled" ? (
        <div role="alert" className="flex items-center gap-2 border-b bg-muted px-4 py-1.5 text-[13px] text-muted-foreground">
          <Lock className="size-4 shrink-0" />
          <span className="flex-1">{t("banners.canceled")}</span>
        </div>
      ) : null}
    </div>
  );
}
