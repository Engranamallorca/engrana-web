import { beforeAll, describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({ cookies: async () => ({ get: () => undefined }) }));

beforeAll(() => {
  process.env.SUPPORT_MODE_SECRET = "test-secret";
  process.env.NEXT_PUBLIC_SUPABASE_URL = "http://localhost:54321";
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon";
});

describe("token del modo soporte", async () => {
  const { decodeSupportToken, encodeSupportToken } = await import("@/lib/support-mode");
  const exp = Math.floor(Date.now() / 1000) + 60;

  it("ida y vuelta", () => {
    const t = encodeSupportToken({ orgId: "o", userId: "u", exp });
    expect(decodeSupportToken(t)).toEqual({ orgId: "o", userId: "u", exp });
  });
  it("rechaza tokens manipulados", () => {
    const t = encodeSupportToken({ orgId: "o", userId: "u", exp });
    const [, sig] = t.split(".");
    const forged = `${Buffer.from(JSON.stringify({ orgId: "otra", userId: "u", exp })).toString("base64url")}.${sig}`;
    expect(decodeSupportToken(forged)).toBeNull();
    expect(decodeSupportToken("basura")).toBeNull();
  });
  it("rechaza tokens caducados", () => {
    const t = encodeSupportToken({ orgId: "o", userId: "u", exp: 1 });
    expect(decodeSupportToken(t)).toBeNull();
  });
});
