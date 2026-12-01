/**
 * Garantiza que todos los textos de interfaz existen en es y en:
 * claves estáticas usadas en el código, claves dinámicas conocidas y
 * los errores que devuelven las Server Actions.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import es from "@/messages/es.json";
import en from "@/messages/en.json";
import { MODULE_KEYS, SELLABLE_MODULES } from "@/config/modules";
import { IMPORT_FIELDS } from "@/lib/import/columns";
import { CONSENT_BASES } from "@/lib/schemas/crm";

type Tree = { [k: string]: string | Tree };

function flatten(tree: Tree, prefix = ""): string[] {
  return Object.entries(tree).flatMap(([k, v]) =>
    typeof v === "string" ? [`${prefix}${k}`] : flatten(v, `${prefix}${k}.`),
  );
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|mts)$/.test(f) ? [p] : [];
  });
}

const root = path.resolve(__dirname, "../..");
const sources = ["app", "components", "lib"]
  .flatMap((d) => walk(path.join(root, d)))
  .map((f) => readFileSync(f, "utf8"));

const used = new Set<string>();
for (const src of sources) {
  for (const m of src.matchAll(/\bt\("([a-zA-Z0-9_.]+)"/g)) used.add(m[1]!);
  for (const m of src.matchAll(/ActionError\("([a-zA-Z0-9_.]+)"\)/g)) used.add(m[1]!);
  for (const m of src.matchAll(/"(errors\.[a-zA-Z]+)"/g)) used.add(m[1]!);
}
const dynamic = [
  ...MODULE_KEYS.flatMap((k) => [
    `modules.${k}.name`,
    `modules.${k}.description`,
    `modules.${k}.longDescription`,
  ]),
  ...SELLABLE_MODULES.flatMap((k) => [`modules.${k}.emptyTitle`, `modules.${k}.emptyDescription`]),
  ...["owner", "admin", "manager", "sales"].map((r) => `roles.${r}`),
  ...CONSENT_BASES.map((c) => `consent.${c}`),
  ...["active", "trialing", "past_due", "locked", "canceled"].map((s) => `moduleStatus.${s}`),
  ...["active", "past_due", "locked", "canceled"].map((s) => `orgStatus.${s}`),
  ...["full", "grace", "locked", "canceled"].map((s) => `billing.access.${s}`),
  ...["tax_id", "email", "phone", "domain"].map((s) => `import.match.${s}`),
  ...IMPORT_FIELDS.map((f) => `import.fields.${f}`),
  ...["stripe", "manual"].map((s) => `admin.source.${s}`),
  ...["new_sale", "module_added", "payment_failed", "locked", "reactivated", "canceled"].map(
    (s) => `admin.notifications.types.${s}`,
  ),
];

describe("i18n", () => {
  const esKeys = new Set(flatten(es as Tree));
  const enKeys = new Set(flatten(en as Tree));

  it("es y en tienen exactamente las mismas claves", () => {
    expect([...esKeys].filter((k) => !enKeys.has(k))).toEqual([]);
    expect([...enKeys].filter((k) => !esKeys.has(k))).toEqual([]);
  });

  it("todas las claves usadas en el código existen", () => {
    expect(used.size).toBeGreaterThan(200);
    const missing = [...used, ...dynamic].filter((k) => !esKeys.has(k));
    expect(missing).toEqual([]);
  });
});
