"use server";

import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { getOrgContext } from "@/lib/org-context";

export interface SearchHit {
  type: "company" | "contact";
  id: string;
  title: string;
  subtitle: string | null;
}

/** Búsqueda global (Ctrl/Cmd+K): empresas y contactos de la organización. */
export async function searchEntities(slug: string, query: string): Promise<SearchHit[]> {
  const q = z.string().trim().min(2).max(80).safeParse(query);
  if (!q.success) return [];
  const ctx = await getOrgContext(slug);
  const supabase = await createClient();
  // Escapa comodines y separadores del filtro "or" de PostgREST.
  const term = q.data.replace(/[%_,()\\]/g, " ").trim();
  const like = `%${term}%`;

  const [companies, contacts] = await Promise.all([
    supabase
      .from("companies")
      .select("id, name, tax_id, region")
      .eq("organization_id", ctx.org.id)
      .or(`name.ilike.${like},tax_id.ilike.${like},email.ilike.${like},domain.ilike.${like}`)
      .order("name")
      .limit(8),
    supabase
      .from("contacts")
      .select("id, name, email, phone, companies(name)")
      .eq("organization_id", ctx.org.id)
      .or(`name.ilike.${like},email.ilike.${like},phone.ilike.${like}`)
      .order("name")
      .limit(8),
  ]);

  return [
    ...(companies.data ?? []).map((c) => ({
      type: "company" as const,
      id: c.id,
      title: c.name,
      subtitle: [c.tax_id, c.region].filter(Boolean).join(" · ") || null,
    })),
    ...(contacts.data ?? []).map((c) => ({
      type: "contact" as const,
      id: c.id,
      title: c.name,
      subtitle:
        [(c.companies as { name: string } | null)?.name, c.email ?? c.phone]
          .filter(Boolean)
          .join(" · ") || null,
    })),
  ];
}
