/**
 * Textos de los avisos al superadmin (email y push). El superadmin es
 * Engrana, así que estos textos van en español y no pasan por i18n.
 */
import type { NotificationPayload, NotificationType } from "@/lib/billing/types";

const MODULE_LABELS: Record<string, string> = {
  captacion_reactivacion: "Captación y reactivación",
  pipeline: "Pipeline",
  correos_ia: "Correos con IA",
  informes: "Informes",
};

export function formatMoney(cents: number | undefined, currency = "eur"): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format((cents ?? 0) / 100);
}

function formatDate(iso: string | null | undefined): string {
  if (!iso) return "";
  return new Intl.DateTimeFormat("es-ES", { dateStyle: "long", timeZone: "Europe/Madrid" }).format(
    new Date(iso),
  );
}

function modulesText(p: NotificationPayload): string {
  return (p.modules ?? []).map((m) => MODULE_LABELS[m.key] ?? m.key).join(" + ") || "—";
}

function seatsText(p: NotificationPayload): string {
  const n = p.seats_total ?? (p.modules ?? []).reduce((s, m) => s + m.seats, 0);
  return `${n} ${n === 1 ? "asiento" : "asientos"}`;
}

export function notificationSubject(type: NotificationType, p: NotificationPayload): string {
  const org = p.organization_name;
  switch (type) {
    case "new_sale":
      return `Nueva venta: ${org} · ${modulesText(p)} · ${seatsText(p)} · ${formatMoney(p.monthly_amount_cents, p.currency)}/mes`;
    case "module_added":
      return `Módulo añadido: ${org} · ${modulesText(p)} · ${seatsText(p)} · ${formatMoney(p.monthly_amount_cents, p.currency)}/mes`;
    case "payment_failed":
      return `Impago: ${org} · ${formatMoney(p.amount_cents, p.currency)}`;
    case "locked":
      return `Cuenta bloqueada: ${org} · gracia vencida`;
    case "reactivated":
      return `Reactivado: ${org} · ${formatMoney(p.amount_cents, p.currency)} cobrado`;
    case "canceled":
      return `Baja: ${org} · ${modulesText(p)}`;
  }
}

export function notificationBody(
  type: NotificationType,
  p: NotificationPayload,
  adminUrl: string,
): string {
  const lines = [notificationSubject(type, p), ""];
  if (type === "payment_failed" && p.grace_until) {
    lines.push(
      `Periodo de gracia hasta el ${formatDate(p.grace_until)}. Después, la cuenta se bloqueará automáticamente.`,
    );
  }
  if (type === "locked" && p.grace_until) {
    lines.push(
      `La gracia venció el ${formatDate(p.grace_until)}. Los datos se conservan; se reactiva sola al pagar.`,
    );
  }
  if (p.modules && p.modules.length > 0) {
    lines.push("Módulos:");
    for (const m of p.modules)
      lines.push(`  · ${MODULE_LABELS[m.key] ?? m.key}: ${m.seats} asientos`);
  }
  lines.push("", `Ver en el panel: ${adminUrl}`);
  return lines.join("\n");
}
