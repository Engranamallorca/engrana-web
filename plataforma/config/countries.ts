/** Países ofrecidos al crear una organización (UE/EEE primero). Nombres vía Intl.DisplayNames. */
export const COUNTRIES = [
  "ES",
  "PT",
  "FR",
  "IT",
  "DE",
  "AT",
  "BE",
  "NL",
  "LU",
  "IE",
  "DK",
  "SE",
  "FI",
  "PL",
  "CZ",
  "SK",
  "HU",
  "SI",
  "HR",
  "RO",
  "BG",
  "GR",
  "CY",
  "MT",
  "EE",
  "LV",
  "LT",
  "NO",
  "IS",
  "LI",
  "CH",
  "GB",
  "AD",
  "MC",
] as const;

export function countryOptions(locale: string): Array<{ code: string; name: string }> {
  const dn = new Intl.DisplayNames([locale], { type: "region" });
  return COUNTRIES.map((code) => ({ code, name: dn.of(code) ?? code })).sort((a, b) =>
    a.code === "ES" ? -1 : b.code === "ES" ? 1 : a.name.localeCompare(b.name, locale),
  );
}

export function timezoneOptions(): string[] {
  const all = Intl.supportedValuesOf("timeZone");
  const europe = all.filter((tz) => tz.startsWith("Europe/") || tz.startsWith("Atlantic/"));
  return [...europe, ...all.filter((tz) => !europe.includes(tz))];
}
