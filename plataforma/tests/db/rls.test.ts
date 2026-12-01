/**
 * Tests de RLS y funciones SQL contra un Postgres real con las migraciones.
 * Se ejecutan si existe DATABASE_URL_TEST (supabase start o scripts/test-db.sh).
 */
import { randomUUID } from "node:crypto";
import pg from "pg";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const url = process.env.DATABASE_URL_TEST;
const d = url ? describe : describe.skip;

let pool: pg.Pool;

interface U {
  id: string;
  email: string;
}
const users: Record<"ana" | "bea" | "carlos" | "admin" | "nuevo", U> = {
  ana: { id: randomUUID(), email: `ana-${Date.now()}@test.local` },
  bea: { id: randomUUID(), email: `bea-${Date.now()}@test.local` },
  carlos: { id: randomUUID(), email: `carlos-${Date.now()}@test.local` },
  admin: { id: randomUUID(), email: `root-${Date.now()}@test.local` },
  nuevo: { id: randomUUID(), email: `nuevo-${Date.now()}@test.local` },
};
let orgA = "";
let orgB = "";
const suffix = Date.now().toString(36);

/** Ejecuta fn como usuario autenticado dentro de una transacción que se deshace. */
async function as<T>(
  user: U | null,
  fn: (c: pg.PoolClient) => Promise<T>,
  commit = false,
): Promise<T> {
  const c = await pool.connect();
  try {
    await c.query("begin");
    if (user) {
      await c.query("select set_config('request.jwt.claim.sub', $1, true)", [user.id]);
      await c.query("select set_config('request.jwt.claims', $1, true)", [
        JSON.stringify({ sub: user.id, email: user.email, role: "authenticated" }),
      ]);
      await c.query("set local role authenticated");
    } else {
      await c.query("set local role anon");
    }
    const out = await fn(c);
    await c.query(commit ? "commit" : "rollback");
    return out;
  } catch (e) {
    await c.query("rollback");
    throw e;
  } finally {
    c.release();
  }
}

async function sqlError(p: Promise<unknown>): Promise<string> {
  try {
    await p;
    return "no_error";
  } catch (e) {
    return (e as Error).message;
  }
}

d("RLS y reglas de negocio en SQL", () => {
  beforeAll(async () => {
    pool = new pg.Pool({ connectionString: url, max: 4 });
    for (const u of Object.values(users)) {
      await pool.query(
        "insert into auth.users (id, email, raw_user_meta_data, aud, role) values ($1, $2, $3, 'authenticated', 'authenticated')",
        [u.id, u.email, JSON.stringify({ full_name: u.email.split("@")[0] })],
      );
    }
    await pool.query("update public.profiles set is_superadmin = true where id = $1", [
      users.admin.id,
    ]);

    orgA = await as(
      users.ana,
      async (c) => {
        const r = await c.query(
          "select id from public.create_organization($1, $2, 'ES', 'B12345678')",
          ["Org A", `org-a-${suffix}`],
        );
        return r.rows[0].id as string;
      },
      true,
    );
    orgB = await as(
      users.bea,
      async (c) => {
        const r = await c.query("select id from public.create_organization($1, $2, 'FR')", [
          "Org B",
          `org-b-${suffix}`,
        ]);
        return r.rows[0].id as string;
      },
      true,
    );
    // Org A con 3 asientos de pipeline; Carlos es comercial de A.
    await pool.query(
      "insert into public.organization_modules (organization_id, module_key, seats, status, source) values ($1, 'pipeline', 3, 'active', 'stripe')",
      [orgA],
    );
    await pool.query(
      "insert into public.memberships (organization_id, user_id, role) values ($1, $2, 'sales')",
      [orgA, users.carlos.id],
    );
    await pool.query(
      "insert into public.companies (organization_id, name, tax_id) values ($1, 'Cliente de A', 'B-111')",
      [orgA],
    );
    await pool.query(
      "insert into public.companies (organization_id, name, tax_id) values ($1, 'Cliente de B', 'B-222')",
      [orgB],
    );
  });

  afterAll(async () => {
    if (!pool) return;
    await pool.query("delete from public.organizations where id = any($1)", [
      [orgA, orgB].filter(Boolean),
    ]);
    await pool.query("delete from auth.users where id = any($1)", [
      Object.values(users).map((u) => u.id),
    ]);
    await pool.end();
  });

  it("el perfil se crea al registrarse", async () => {
    const r = await pool.query("select email, full_name from public.profiles where id = $1", [
      users.ana.id,
    ]);
    expect(r.rows[0]).toMatchObject({ email: users.ana.email });
  });

  it("create_organization deja al usuario como owner y registra auditoría", async () => {
    const r = await pool.query(
      "select role from public.memberships where organization_id = $1 and user_id = $2",
      [orgA, users.ana.id],
    );
    expect(r.rows[0]?.role).toBe("owner");
    const a = await pool.query("select action from public.audit_log where organization_id = $1", [
      orgA,
    ]);
    expect(a.rows.map((x) => x.action)).toContain("organization.created");
  });

  it("no se pueden usar slugs reservados", async () => {
    const msg = await sqlError(
      as(users.ana, (c) => c.query("select public.create_organization('X', 'admin', 'ES')")),
    );
    expect(msg).toContain("slug_reserved");
  });

  it("cada usuario solo ve su organización y sus empresas", async () => {
    const orgs = await as(users.ana, (c) => c.query("select id from public.organizations"));
    expect(orgs.rows.map((r) => r.id)).toEqual([orgA]);
    const companies = await as(users.bea, (c) => c.query("select name from public.companies"));
    expect(companies.rows.map((r) => r.name)).toEqual(["Cliente de B"]);
  });

  it("anon no ve nada", async () => {
    const r = await as(null, (c) => c.query("select count(*)::int as n from public.organizations"));
    expect(r.rows[0].n).toBe(0);
    const msg = await sqlError(as(null, (c) => c.query("select * from public.companies")));
    expect(msg).toContain("permission denied");
  });

  it("no se puede insertar en otra organización", async () => {
    const msg = await sqlError(
      as(users.ana, (c) =>
        c.query("insert into public.companies (organization_id, name) values ($1, 'Intrusa')", [
          orgB,
        ]),
      ),
    );
    expect(msg).toContain("row-level security");
  });

  it("el superadmin lo lee todo pero no escribe en clientes", async () => {
    const r = await as(users.admin, (c) =>
      c.query("select id from public.organizations where id = any($1)", [[orgA, orgB]]),
    );
    expect(r.rows).toHaveLength(2);
    const msg = await sqlError(
      as(users.admin, (c) =>
        c.query("insert into public.companies (organization_id, name) values ($1, 'X')", [orgA]),
      ),
    );
    expect(msg).toContain("row-level security");
  });

  it("un usuario no puede hacerse superadmin ni tocar campos de facturación", async () => {
    expect(
      await sqlError(
        as(users.ana, (c) =>
          c.query("update public.profiles set is_superadmin = true where id = $1", [users.ana.id]),
        ),
      ),
    ).toContain("permission denied");
    expect(
      await sqlError(
        as(users.ana, (c) =>
          c.query(
            "update public.organizations set status = 'active', grace_until = null where id = $1",
            [orgA],
          ),
        ),
      ),
    ).toContain("permission denied");
    expect(
      await sqlError(
        as(users.ana, (c) =>
          c.query(
            "insert into public.organization_modules (organization_id, module_key, seats, status, source) values ($1, 'informes', 99, 'active', 'manual')",
            [orgA],
          ),
        ),
      ),
    ).toContain("permission denied");
    const ok = await as(users.ana, (c) =>
      c.query("update public.organizations set name = 'Org A2' where id = $1 returning name", [
        orgA,
      ]),
    );
    expect(ok.rows[0]?.name).toBe("Org A2");
  });

  it("un comercial no puede cambiar roles ni invitar", async () => {
    const upd = await as(users.carlos, (c) =>
      c.query("update public.memberships set role = 'owner' where user_id = $1 returning id", [
        users.carlos.id,
      ]),
    );
    expect(upd.rowCount).toBe(0);
    const msg = await sqlError(
      as(users.carlos, (c) =>
        c.query(
          "insert into public.invitations (organization_id, email, role, invited_by) values ($1, 'x@y.es', 'sales', $2)",
          [orgA, users.carlos.id],
        ),
      ),
    );
    expect(msg).toContain("row-level security");
  });

  it("no se puede quitar el último owner", async () => {
    const msg = await sqlError(
      as(users.ana, (c) =>
        c.query("delete from public.memberships where user_id = $1 and organization_id = $2", [
          users.ana.id,
          orgA,
        ]),
      ),
    );
    expect(msg).toContain("last_owner");
  });

  it("has_module respeta estado, prueba y bloqueo", async () => {
    const q = (org: string, key: string) =>
      as(
        users.ana,
        async (c) =>
          (await c.query("select public.has_module($1, $2) as v", [org, key])).rows[0].v as boolean,
      );
    expect(await q(orgA, "pipeline")).toBe(true);
    expect(await q(orgA, "captacion_reactivacion")).toBe(false);

    await pool.query(
      "update public.organizations set status = 'past_due', grace_until = now() + interval '3 days' where id = $1",
      [orgA],
    );
    expect(await q(orgA, "pipeline")).toBe(true);
    await pool.query(
      "update public.organizations set grace_until = now() - interval '1 minute' where id = $1",
      [orgA],
    );
    expect(await q(orgA, "pipeline")).toBe(false);
    await pool.query(
      "update public.organizations set status = 'locked', grace_until = null where id = $1",
      [orgA],
    );
    expect(await q(orgA, "pipeline")).toBe(false);
    await pool.query("update public.organizations set status = 'active' where id = $1", [orgA]);

    await pool.query(
      "insert into public.organization_modules (organization_id, module_key, seats, status, source, trial_ends_at) values ($1, 'captacion_reactivacion', 1, 'trialing', 'manual', now() - interval '1 day')",
      [orgA],
    );
    expect(await q(orgA, "captacion_reactivacion")).toBe(false);
    await pool.query(
      "update public.organization_modules set trial_ends_at = now() + interval '5 days' where organization_id = $1 and module_key = 'captacion_reactivacion'",
      [orgA],
    );
    expect(await q(orgA, "captacion_reactivacion")).toBe(true);
    await pool.query(
      "delete from public.organization_modules where organization_id = $1 and module_key = 'captacion_reactivacion'",
      [orgA],
    );
  });

  it("una organización bloqueada no puede escribir pero conserva sus datos", async () => {
    await pool.query("update public.organizations set status = 'locked' where id = $1", [orgA]);
    try {
      const read = await as(users.ana, (c) =>
        c.query("select count(*)::int as n from public.companies"),
      );
      expect(read.rows[0].n).toBe(1);
      const msg = await sqlError(
        as(users.ana, (c) =>
          c.query("insert into public.companies (organization_id, name) values ($1, 'Nueva')", [
            orgA,
          ]),
        ),
      );
      expect(msg).toContain("row-level security");
    } finally {
      await pool.query("update public.organizations set status = 'active' where id = $1", [orgA]);
    }
  });

  it("límite de asientos al invitar (3 asientos: 2 miembros + 1 invitación)", async () => {
    const usage = await as(users.ana, (c) =>
      c.query("select * from public.get_seat_usage($1)", [orgA]),
    );
    expect(usage.rows[0]).toEqual({ used: 2, seat_limit: 3 });
    const notMine = await as(users.bea, (c) =>
      c.query("select * from public.get_seat_usage($1)", [orgA]),
    );
    expect(notMine.rows).toHaveLength(0);

    await as(
      users.ana,
      (c) =>
        c.query(
          "insert into public.invitations (organization_id, email, role, invited_by) values ($1, $2, 'sales', $3)",
          [orgA, users.nuevo.email, users.ana.id],
        ),
      true,
    );
    const msg = await sqlError(
      as(users.ana, (c) =>
        c.query(
          "insert into public.invitations (organization_id, email, role, invited_by) values ($1, 'otro@test.local', 'sales', $2)",
          [orgA, users.ana.id],
        ),
      ),
    );
    expect(msg).toContain("seat_limit_reached");
  });

  it("aceptar invitación: solo el email invitado, una vez", async () => {
    const token = (
      await pool.query(
        "select token from public.invitations where organization_id = $1 and email = $2",
        [orgA, users.nuevo.email],
      )
    ).rows[0].token as string;
    const wrong = await sqlError(
      as(users.bea, (c) => c.query("select public.accept_invitation($1)", [token])),
    );
    expect(wrong).toContain("invitation_email_mismatch");

    const info = await as(null, (c) => c.query("select * from public.get_invitation($1)", [token]));
    expect(info.rows[0]).toMatchObject({ organization_name: "Org A", accepted: false });

    await as(users.nuevo, (c) => c.query("select public.accept_invitation($1)", [token]), true);
    const m = await pool.query(
      "select role from public.memberships where organization_id = $1 and user_id = $2",
      [orgA, users.nuevo.id],
    );
    expect(m.rows[0]?.role).toBe("sales");
    const again = await sqlError(
      as(users.nuevo, (c) => c.query("select public.accept_invitation($1)", [token])),
    );
    expect(again).toContain("invitation_used");
  });

  it("índices de duplicados por organización (CIF normalizado)", async () => {
    const msg = await sqlError(
      as(users.ana, (c) =>
        c.query(
          "insert into public.companies (organization_id, name, tax_id) values ($1, 'Dup', 'b111')",
          [orgA],
        ),
      ),
    );
    expect(msg).toContain("companies_org_tax_id_uq");
    // El mismo CIF en otra organización sí se permite.
    const ok = await as(users.bea, (c) =>
      c.query(
        "insert into public.companies (organization_id, name, tax_id) values ($1, 'Otra', 'B111') returning id",
        [orgB],
      ),
    );
    expect(ok.rowCount).toBe(1);
  });

  it("billing_daily_maintenance bloquea con la gracia vencida y avisa", async () => {
    await pool.query(
      "update public.organizations set status = 'past_due', grace_until = now() - interval '1 hour' where id = $1",
      [orgB],
    );
    const r = await pool.query("select public.billing_daily_maintenance() as out");
    expect(r.rows[0].out.locked).toBeGreaterThanOrEqual(1);
    const org = await pool.query("select status from public.organizations where id = $1", [orgB]);
    expect(org.rows[0].status).toBe("locked");
    const n = await pool.query(
      "select type from public.admin_notifications where organization_id = $1",
      [orgB],
    );
    expect(n.rows.map((x) => x.type)).toContain("locked");
    // No se puede llamar desde la API.
    const msg = await sqlError(
      as(users.bea, (c) => c.query("select public.billing_daily_maintenance()")),
    );
    expect(msg).toContain("permission denied");
  });

  it("avisos de admin: solo el superadmin", async () => {
    const mine = await as(users.bea, (c) =>
      c.query("select count(*)::int as n from public.admin_notifications"),
    );
    expect(mine.rows[0].n).toBe(0);
    const root = await as(users.admin, (c) =>
      c.query(
        "select count(*)::int as n from public.admin_notifications where organization_id = $1",
        [orgB],
      ),
    );
    expect(root.rows[0].n).toBeGreaterThanOrEqual(1);
  });
});
