import "server-only";
import { z } from "zod";
import { ActionError } from "@/lib/org-context";

export type ActionResult<T = undefined> =
  | ({ ok: true } & (T extends undefined ? object : { data: T }))
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

/** Envuelve una Server Action: valida con Zod y convierte errores en claves i18n. */
export async function runAction<T>(fn: () => Promise<T>): Promise<ActionResult<T>> {
  try {
    const data = await fn();
    return (data === undefined ? { ok: true } : { ok: true, data }) as ActionResult<T>;
  } catch (err) {
    if (err instanceof ActionError) return { ok: false, error: err.key };
    if (err instanceof z.ZodError) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of err.issues) {
        const k = issue.path.join(".");
        if (!fieldErrors[k]) fieldErrors[k] = issue.message;
      }
      return { ok: false, error: "errors.validation", fieldErrors };
    }
    // Errores de redirect/notFound de Next deben propagarse.
    if (err && typeof err === "object" && "digest" in err) throw err;
    console.error("[action]", err);
    return { ok: false, error: "errors.unexpected" };
  }
}

/** Traduce errores conocidos de Postgres/Supabase a claves i18n. */
export function dbError(error: { message: string; code?: string } | null): never | void {
  if (!error) return;
  const m = error.message;
  if (m.includes("seat_limit_reached")) throw new ActionError("errors.seatLimit");
  if (m.includes("last_owner")) throw new ActionError("errors.lastOwner");
  if (m.includes("slug_reserved")) throw new ActionError("errors.slugReserved");
  if (m.includes("invitation_expired")) throw new ActionError("errors.invitationExpired");
  if (m.includes("invitation_used")) throw new ActionError("errors.invitationUsed");
  if (m.includes("invitation_email_mismatch"))
    throw new ActionError("errors.invitationEmailMismatch");
  if (m.includes("invitation_not_found")) throw new ActionError("errors.invitationNotFound");
  if (error.code === "23505") {
    if (m.includes("slug")) throw new ActionError("errors.slugTaken");
    if (m.includes("invitations_pending_unique")) throw new ActionError("errors.alreadyInvited");
    if (m.includes("tax_id")) throw new ActionError("errors.duplicateTaxId");
    if (m.includes("email")) throw new ActionError("errors.duplicateEmail");
    if (m.includes("phone")) throw new ActionError("errors.duplicatePhone");
    throw new ActionError("errors.duplicate");
  }
  if (error.code === "42501" || m.includes("row-level security"))
    throw new ActionError("errors.forbidden");
  throw new Error(m);
}
