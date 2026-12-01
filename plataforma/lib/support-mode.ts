import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { requireEnv } from "@/lib/env";

/**
 * Modo soporte ("entrar como este cliente"): cookie firmada con HMAC que
 * permite al superadmin ver una organización en SOLO LECTURA.
 */
export const SUPPORT_COOKIE = "engrana_support";
const TTL_SECONDS = 60 * 60; // 1 hora

interface SupportPayload {
  orgId: string;
  userId: string;
  exp: number;
}

function sign(data: string): string {
  return createHmac("sha256", requireEnv("SUPPORT_MODE_SECRET")).update(data).digest("base64url");
}

export function encodeSupportToken(p: SupportPayload): string {
  const data = Buffer.from(JSON.stringify(p)).toString("base64url");
  return `${data}.${sign(data)}`;
}

export function decodeSupportToken(
  token: string | undefined,
  now = Date.now(),
): SupportPayload | null {
  if (!token) return null;
  const [data, sig] = token.split(".");
  if (!data || !sig) return null;
  const expected = Buffer.from(sign(data));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const p = JSON.parse(Buffer.from(data, "base64url").toString()) as SupportPayload;
    return p.exp * 1000 > now ? p : null;
  } catch {
    return null;
  }
}

export async function startSupportSession(orgId: string, userId: string) {
  const store = await cookies();
  store.set(
    SUPPORT_COOKIE,
    encodeSupportToken({ orgId, userId, exp: Math.floor(Date.now() / 1000) + TTL_SECONDS }),
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: TTL_SECONDS,
    },
  );
}

export async function endSupportSession() {
  const store = await cookies();
  store.delete(SUPPORT_COOKIE);
}

export async function getSupportSession(): Promise<SupportPayload | null> {
  if (!process.env.SUPPORT_MODE_SECRET) return null;
  const store = await cookies();
  return decodeSupportToken(store.get(SUPPORT_COOKIE)?.value);
}
