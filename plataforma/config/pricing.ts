import type { ModuleKey } from "@/config/modules";

/**
 * Precios en EUR (céntimos). Los lee `scripts/stripe-setup.ts` para crear
 * o actualizar productos y precios en Stripe, y la app para mostrarlos.
 *
 * TODO(jaume): fijar los importes reales antes de pasar a producción.
 */
export const CURRENCY = "eur" as const;

export interface ModulePrice {
  /** Precio por comercial (asiento) y mes, en céntimos, sin IVA. */
  monthlyPerSeatCents: number;
  /** lookup_key del precio en Stripe (estable entre entornos). */
  lookupKey: string;
}

export const MODULE_PRICING: Partial<Record<ModuleKey, ModulePrice>> = {
  captacion_reactivacion: {
    monthlyPerSeatCents: 4900, // TODO(jaume): importe real
    lookupKey: "engrana_captacion_reactivacion_seat_monthly_v1",
  },
  pipeline: {
    monthlyPerSeatCents: 3900, // TODO(jaume): importe real
    lookupKey: "engrana_pipeline_seat_monthly_v1",
  },
};

/** Cuota de alta única (opcional). null = sin cuota de alta. */
export const SETUP_FEE: { amountCents: number; lookupKey: string } | null = {
  amountCents: 0, // TODO(jaume): importe real o null para desactivarla
  lookupKey: "engrana_setup_fee_v1",
};

/** ¿Cobrar la cuota de alta en la primera compra? */
export function setupFeeEnabled(): boolean {
  return SETUP_FEE !== null && SETUP_FEE.amountCents > 0;
}

export function priceFor(moduleKey: ModuleKey): ModulePrice | null {
  return MODULE_PRICING[moduleKey] ?? null;
}
