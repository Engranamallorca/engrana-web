import { describe, expect, it } from "vitest";
import { SLUG_RE, slugify } from "@/lib/slug";

describe("slugify", () => {
  it.each([
    ["Distribuciones Mallorca, S.L.", "distribuciones-mallorca-s-l"],
    ["Ñandú Comercial", "nandu-comercial"],
    ["  ACME  ", "acme"],
  ])("%s → %s", (input, out) => {
    expect(slugify(input)).toBe(out);
    expect(SLUG_RE.test(slugify(input))).toBe(true);
  });
  it("nombres muy cortos reciben sufijo", () => {
    expect(slugify("A")).toMatch(/^a-[a-z0-9]{1,4}$/);
  });
});
