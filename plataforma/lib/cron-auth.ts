import "server-only";
import { timingSafeEqual } from "node:crypto";

/** Comprueba "Authorization: Bearer <CRON_SECRET>" en tiempo constante. */
export function isCronAuthorized(header: string | null, secret: string | undefined): boolean {
  if (!secret || !header?.startsWith("Bearer ")) return false;
  const given = Buffer.from(header.slice(7));
  const expected = Buffer.from(secret);
  return given.length === expected.length && timingSafeEqual(given, expected);
}
