import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { monthlyFeeCents, type MetricsModule, type MetricsOrg } from "./metrics";

export interface CustomerRow {
  id: string;
  name: string;
  slug: string;
  country: string;
  status: MetricsOrg["status"];
  grace_until: string | null;
  created_at: string;
  modules: string[];
  seats: number;
  monthlyCents: number;
  nextCharge: string | null;
  stripe_customer_id: string | null;
}

/** Datos del panel (service_role: el llamador ya comprobó que es superadmin). */
export async function loadAdminData() {
  const db = createAdminClient();
  const [orgs, modules, events] = await Promise.all([
    db
      .from("organizations")
      .select("id, name, slug, country, status, grace_until, created_at, stripe_customer_id")
      .order("created_at", { ascending: false }),
    db
      .from("organization_modules")
      .select(
        "organization_id, module_key, seats, status, source, trial_ends_at, current_period_end, cancel_at_period_end, unit_amount_cents",
      ),
    db
      .from("admin_notifications")
      .select("type, organization_id, created_at")
      .gte("created_at", new Date(Date.now() - 62 * 86400_000).toISOString()),
  ]);
  return {
    orgs: (orgs.data ?? []) as Array<
      MetricsOrg & {
        name: string;
        slug: string;
        country: string;
        stripe_customer_id: string | null;
      }
    >,
    modules: (modules.data ?? []) as Array<MetricsModule & { current_period_end: string | null }>,
    events: events.data ?? [],
  };
}

export function buildCustomerRows(data: Awaited<ReturnType<typeof loadAdminData>>): CustomerRow[] {
  return data.orgs.map((o) => {
    const mods = data.modules.filter((m) => m.organization_id === o.id && m.status !== "canceled");
    const stripeEnds = mods
      .filter((m) => m.source === "stripe" && m.current_period_end && !m.cancel_at_period_end)
      .map((m) => m.current_period_end!)
      .sort();
    return {
      id: o.id,
      name: o.name,
      slug: o.slug,
      country: o.country,
      status: o.status,
      grace_until: o.grace_until,
      created_at: o.created_at,
      modules: mods.map((m) => m.module_key),
      seats: mods.reduce((s, m) => Math.max(s, m.seats), 0),
      monthlyCents: monthlyFeeCents(o.id, data.modules, o),
      nextCharge: stripeEnds[0] ?? null,
      stripe_customer_id: o.stripe_customer_id,
    };
  });
}

export async function unreadNotificationsCount(): Promise<number> {
  const { count } = await createAdminClient()
    .from("admin_notifications")
    .select("id", { count: "exact", head: true })
    .is("read_at", null);
  return count ?? 0;
}
