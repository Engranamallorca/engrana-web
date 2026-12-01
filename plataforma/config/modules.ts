/** Catálogo de módulos (espejo de la tabla public.modules). */
export const MODULE_KEYS = [
  "captacion_reactivacion",
  "pipeline",
  "correos_ia",
  "informes",
] as const;
export type ModuleKey = (typeof MODULE_KEYS)[number];

/** Módulos que ya se pueden contratar. */
export const SELLABLE_MODULES: readonly ModuleKey[] = ["captacion_reactivacion", "pipeline"];

/** Ruta (segmento) de cada módulo dentro de /[locale]/[org]/... */
export const MODULE_ROUTES: Record<ModuleKey, string> = {
  captacion_reactivacion: "captacion",
  pipeline: "pipeline",
  correos_ia: "correos",
  informes: "informes",
};

export function isModuleKey(v: unknown): v is ModuleKey {
  return typeof v === "string" && (MODULE_KEYS as readonly string[]).includes(v);
}

export function moduleKeyFromRoute(segment: string): ModuleKey | null {
  const entry = Object.entries(MODULE_ROUTES).find(([, route]) => route === segment);
  return entry ? (entry[0] as ModuleKey) : null;
}
