"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth";
import { dbError, runAction, type ActionResult } from "@/lib/actions";
import { LOCALES } from "@/i18n/routing";

export async function updateProfile(
  _: unknown,
  formData: FormData,
): Promise<ActionResult<{ locale: string }>> {
  return runAction(async () => {
    const user = await requireUser("/account");
    const input = z
      .object({ full_name: z.string().trim().min(2).max(120), locale: z.enum(LOCALES) })
      .parse({ full_name: formData.get("full_name"), locale: formData.get("locale") });
    const supabase = await createClient();
    const { error } = await supabase.from("profiles").update(input).eq("id", user.id);
    dbError(error);
    revalidatePath("/[locale]", "layout");
    return { locale: input.locale };
  });
}

/** Guarda la suscripción Web Push del navegador (avisos del superadmin). */
export async function savePushSubscription(sub: {
  endpoint: string;
  keys: { p256dh: string; auth: string };
}): Promise<ActionResult> {
  return runAction(async () => {
    const user = await requireUser();
    const input = z
      .object({
        endpoint: z.url(),
        keys: z.object({ p256dh: z.string().min(10), auth: z.string().min(4) }),
      })
      .parse(sub);
    const supabase = await createClient();
    const { error } = await supabase.from("push_subscriptions").upsert(
      {
        user_id: user.id,
        endpoint: input.endpoint,
        p256dh: input.keys.p256dh,
        auth: input.keys.auth,
      },
      { onConflict: "endpoint" },
    );
    dbError(error);
  });
}
