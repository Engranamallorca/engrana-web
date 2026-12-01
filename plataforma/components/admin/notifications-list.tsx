"use client";

import { useState, useTransition } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { BellRing, Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { adminMarkNotificationsRead } from "@/lib/actions/admin";
import { savePushSubscription } from "@/lib/actions/account";
import { cn } from "@/lib/utils";

export interface NotificationItem {
  id: string;
  type: string;
  organization_id: string | null;
  subject: string;
  read_at: string | null;
  created_at: string;
}

const TYPE_VARIANT: Record<string, "success" | "primary" | "warning" | "destructive" | "default"> =
  {
    new_sale: "success",
    module_added: "primary",
    payment_failed: "warning",
    locked: "destructive",
    reactivated: "success",
    canceled: "default",
  };

export function NotificationsList({ items }: { items: NotificationItem[] }) {
  const t = useTranslations();
  const format = useFormatter();
  const [pending, start] = useTransition();
  const unread = items.filter((i) => !i.read_at).length;
  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-2 px-6">
        <span className="text-muted-foreground text-[13px]">
          {t("admin.unread", { n: unread })}
        </span>
        <div className="ml-auto flex gap-2">
          <EnablePushButton />
          {unread > 0 ? (
            <Button
              variant="outline"
              disabled={pending}
              onClick={() => start(async () => void (await adminMarkNotificationsRead("all")))}
            >
              <Check /> {t("admin.notifications.markAll")}
            </Button>
          ) : null}
        </div>
      </div>
      <ul className="divide-y border-y">
        {items.length === 0 ? (
          <li className="text-muted-foreground px-6 py-8 text-[13px]">
            {t("admin.notifications.empty")}
          </li>
        ) : null}
        {items.map((n) => (
          <li
            key={n.id}
            className={cn(
              "flex items-center gap-3 px-6 py-2.5 text-[13px]",
              !n.read_at && "bg-primary-soft/40",
            )}
          >
            <span className="text-muted-foreground tabular w-32 shrink-0">
              {format.dateTime(new Date(n.created_at), "datetime")}
            </span>
            <Badge variant={TYPE_VARIANT[n.type] ?? "default"} className="w-28 justify-center">
              {t(`admin.notifications.types.${n.type}`)}
            </Badge>
            <span className={cn("flex-1 truncate", !n.read_at && "font-medium")}>{n.subject}</span>
            {n.organization_id ? (
              <Link
                href={`/admin/customers/${n.organization_id}`}
                className="text-primary hover:underline"
              >
                {t("admin.notifications.view")}
              </Link>
            ) : null}
            {!n.read_at ? (
              <Button
                size="sm"
                variant="ghost"
                disabled={pending}
                onClick={() => start(async () => void (await adminMarkNotificationsRead([n.id])))}
              >
                {t("admin.notifications.markRead")}
              </Button>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

function urlBase64ToUint8Array(base64: string): Uint8Array<ArrayBuffer> {
  const padding = "=".repeat((4 - (base64.length % 4)) % 4);
  const raw = atob((base64 + padding).replace(/-/g, "+").replace(/_/g, "/"));
  const out = new Uint8Array(new ArrayBuffer(raw.length));
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

/** Activa las notificaciones push del navegador para el superadmin (PWA). */
function EnablePushButton() {
  const t = useTranslations();
  const toast = useToast();
  const [pending, setPending] = useState(false);
  const key = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  if (!key) return null;
  return (
    <Button
      variant="outline"
      disabled={pending}
      onClick={async () => {
        setPending(true);
        try {
          if (!("serviceWorker" in navigator) || !("PushManager" in window))
            throw new Error("unsupported");
          const permission = await Notification.requestPermission();
          if (permission !== "granted") throw new Error("denied");
          const reg = await navigator.serviceWorker.register("/sw.js");
          const sub = await reg.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(key),
          });
          const json = sub.toJSON() as { endpoint: string; keys: { p256dh: string; auth: string } };
          const r = await savePushSubscription(json);
          toast(
            r.ok ? t("admin.notifications.pushEnabled") : t(r.error),
            r.ok ? "success" : "error",
          );
        } catch {
          toast(t("admin.notifications.pushFailed"), "error");
        } finally {
          setPending(false);
        }
      }}
    >
      <BellRing /> {t("admin.notifications.enablePush")}
    </Button>
  );
}
