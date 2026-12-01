import { defineRouting } from "next-intl/routing";

/** Idiomas activos. Preparado para ca, fr, de, it, pt (añadir aquí y en messages/). */
export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const ALL_PLANNED_LOCALES = ["es", "en", "ca", "fr", "de", "it", "pt"] as const;

export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: "es",
  localePrefix: "always",
});

export function isLocale(v: string | null | undefined): v is Locale {
  return !!v && (LOCALES as readonly string[]).includes(v);
}
