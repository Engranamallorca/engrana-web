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
        <div
          role="status"
          className="bg-foreground text-background flex items-center gap-2 px-4 py-1.5 text-[13px]"
        >
          <Eye className="size-4" />
          <span className="flex-1">{t("banners.support", { org: ctx.org.name })}</span>
          <form action={exitSupportMode}>
            <button
              type="submit"
              className="border-background/30 hover:bg-background/10 rounded-sm border px-2 py-0.5 text-xs"
            >
              {t("banners.exitSupport")}
            </button>
          </form>
        </div>
      ) : null}
      {e.inGrace && e.graceUntil ? (
        <div
          role="alert"
          className="border-warning/30 bg-warning-soft text-warning flex items-center gap-2 border-b px-4 py-1.5 text-[13px]"
        >
          <AlertTriangle className="size-4 shrink-0" />
          <span className="flex-1">
            {t("banners.pastDue", {
              date: format.dateTime(new Date(e.graceUntil), {
                dateStyle: "long",
                timeZone: ctx.org.timezone,
              }),
            })}
          </span>
          {ctx.canManage ? (
            <Link
              href={`/${slug}/billing`}
              className={buttonVariants({ size: "sm", variant: "outline" })}
            >
              {t("banners.updatePayment")}
            </Link>
          ) : null}
        </div>
      ) : null}
      {e.access === "locked" ? (
        <div
          role="alert"
          className="border-destructive/30 bg-destructive-soft text-destructive flex items-center gap-2 border-b px-4 py-1.5 text-[13px]"
        >
          <Lock className="size-4 shrink-0" />
          <span className="flex-1">{t("banners.locked")}</span>
        </div>
      ) : null}
      {e.access === "canceled" ? (
        <div
          role="alert"
          className="bg-muted text-muted-foreground flex items-center gap-2 border-b px-4 py-1.5 text-[13px]"
        >
          <Lock className="size-4 shrink-0" />
          <span className="flex-1">{t("banners.canceled")}</span>
        </div>
      ) : null}
    </div>
  );
}
