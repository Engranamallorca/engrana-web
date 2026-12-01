import "server-only";
import { ServerClient } from "postmark";
import * as webpush from "web-push";
import { env } from "@/lib/env";
import type { AdminClient } from "@/lib/supabase/admin";
import type { Notifier, NotificationPayload, NotificationType } from "@/lib/billing/types";
import { notificationBody, notificationSubject } from "./format";

/**
 * Envía los avisos al superadmin: email (Postmark) y Web Push.
 * admin_notifications funciona como bandeja de salida: emailed_at /
 * pushed_at marcan lo enviado y el cron reintenta lo pendiente.
 */
export function createNotifier(db: AdminClient): Notifier & { dispatchPending(): Promise<number> } {
  const e = env();
  const adminUrl = `${e.APP_URL.replace(/\/$/, "")}/es/admin/notifications`;

  async function sendEmail(type: NotificationType, payload: NotificationPayload): Promise<boolean> {
    if (!e.POSTMARK_SERVER_TOKEN || !e.POSTMARK_FROM_EMAIL || !e.SUPERADMIN_EMAIL) {
      console.warn("[avisos] Postmark o SUPERADMIN_EMAIL sin configurar: email no enviado.");
      return false;
    }
    const client = new ServerClient(e.POSTMARK_SERVER_TOKEN);
    await client.sendEmail({
      From: e.POSTMARK_FROM_EMAIL,
      To: e.SUPERADMIN_EMAIL,
      Subject: notificationSubject(type, payload),
      TextBody: notificationBody(type, payload, adminUrl),
      MessageStream: e.POSTMARK_MESSAGE_STREAM,
      Tag: `admin-${type}`,
    });
    return true;
  }

  async function sendPush(type: NotificationType, payload: NotificationPayload): Promise<boolean> {
    if (!e.NEXT_PUBLIC_VAPID_PUBLIC_KEY || !e.VAPID_PRIVATE_KEY) return false;
    webpush.setVapidDetails(e.VAPID_SUBJECT, e.NEXT_PUBLIC_VAPID_PUBLIC_KEY, e.VAPID_PRIVATE_KEY);

    const { data: admins } = await db.from("profiles").select("id").eq("is_superadmin", true);
    const ids = (admins ?? []).map((a) => a.id);
    if (ids.length === 0) return false;
    const { data: subs } = await db
      .from("push_subscriptions")
      .select("id, endpoint, p256dh, auth")
      .in("user_id", ids);
    if (!subs || subs.length === 0) return false;

    const body = JSON.stringify({
      title: "Engrana",
      body: notificationSubject(type, payload),
      url: adminUrl,
    });
    await Promise.all(
      subs.map(async (s) => {
        try {
          await webpush.sendNotification(
            { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
            body,
          );
        } catch (err) {
          const status = (err as { statusCode?: number }).statusCode;
          if (status === 404 || status === 410) {
            await db.from("push_subscriptions").delete().eq("id", s.id); // suscripción caducada
          } else {
            console.error("[avisos] push fallido", status);
          }
        }
      }),
    );
    return true;
  }

  async function dispatch(notificationId: string): Promise<void> {
    try {
      const { data: n } = await db
        .from("admin_notifications")
        .select("id, type, payload, emailed_at, pushed_at")
        .eq("id", notificationId)
        .maybeSingle();
      if (!n) return;
      const payload = n.payload as unknown as NotificationPayload;
      const patch: { emailed_at?: string; pushed_at?: string } = {};
      if (!n.emailed_at && (await sendEmail(n.type, payload)))
        patch.emailed_at = new Date().toISOString();
      if (!n.pushed_at && (await sendPush(n.type, payload)))
        patch.pushed_at = new Date().toISOString();
      if (Object.keys(patch).length > 0) {
        await db.from("admin_notifications").update(patch).eq("id", n.id);
      }
    } catch (err) {
      // Un aviso que falla nunca debe tumbar el webhook: el cron lo reintentará.
      console.error("[avisos] error enviando aviso", notificationId, err);
    }
  }

  async function dispatchPending(): Promise<number> {
    const since = new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString();
    const { data } = await db
      .from("admin_notifications")
      .select("id")
      .is("emailed_at", null)
      .gte("created_at", since)
      .order("created_at")
      .limit(100);
    for (const n of data ?? []) await dispatch(n.id);
    return data?.length ?? 0;
  }

  return { dispatch, dispatchPending };
}
