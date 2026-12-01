import "server-only";
import { ServerClient } from "postmark";
import { env } from "@/lib/env";

/** Email transaccional a clientes (invitaciones, etc.). Devuelve false si Postmark no está configurado. */
export async function sendTransactionalEmail(opts: {
  to: string;
  subject: string;
  text: string;
  tag: string;
}): Promise<boolean> {
  const e = env();
  if (!e.POSTMARK_SERVER_TOKEN || !e.POSTMARK_FROM_EMAIL) {
    console.warn(`[email] Postmark sin configurar; no se envía "${opts.subject}" a ${opts.to}`);
    return false;
  }
  await new ServerClient(e.POSTMARK_SERVER_TOKEN).sendEmail({
    From: e.POSTMARK_FROM_EMAIL,
    To: opts.to,
    Subject: opts.subject,
    TextBody: opts.text,
    MessageStream: e.POSTMARK_MESSAGE_STREAM,
    Tag: opts.tag,
  });
  return true;
}
