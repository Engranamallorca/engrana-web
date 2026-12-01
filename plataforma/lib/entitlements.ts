import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { computeEntitlements, type Entitlements, type OrgModuleRow } from "@/lib/entitlements-core";

export * from "@/lib/entitlements-core";

/**
 * Única función de servidor que decide el acceso de una organización:
 * módulos habilitados, asientos y si la cuenta está en gracia o bloqueada.
 * Lee con la sesión del usuario (RLS): si no es miembro ni superadmin, devuelve null.
 */
export const getEntitlements = cache(
  async (organizationId: string): Promise<Entitlements | null> => {
    const supabase = await createClient();

    const [{ data: org }, { data: modules }, { data: usage }] = await Promise.all([
      supabase
        .from("organizations")
        .select("status, grace_until")
        .eq("id", organizationId)
        .maybeSingle(),
      supabase
        .from("organization_modules")
        .select(
          "module_key, seats, status, source, trial_ends_at, current_period_end, cancel_at_period_end",
        )
        .eq("organization_id", organizationId),
      supabase.rpc("get_seat_usage", { org_id: organizationId }).maybeSingle(),
    ]);

    if (!org) return null;

    return computeEntitlements({
      org,
      modules: (modules ?? []) as OrgModuleRow[],
      seatsUsed: usage?.used ?? 0,
    });
  },
);
