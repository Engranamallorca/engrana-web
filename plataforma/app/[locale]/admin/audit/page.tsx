import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/app/page-header";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input, NativeSelect } from "@/components/ui/input";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { Link } from "@/i18n/navigation";
import { createAdminClient } from "@/lib/supabase/admin";

export async function generateMetadata() {
  const t = await getTranslations();
  return { title: t("admin.nav.audit") };
}

const PAGE = 100;

/** Historial (audit_log) filtrable por organización, acción y fechas. */
export default async function AdminAudit({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    org?: string;
    action?: string;
    from?: string;
    to?: string;
    page?: string;
  }>;
}) {
  setRequestLocale((await params).locale);
  const [t, format, sp] = await Promise.all([getTranslations(), getFormatter(), searchParams]);
  const page = Math.max(0, Number.parseInt(sp.page ?? "0", 10) || 0);
  const db = createAdminClient();

  let q = db
    .from("audit_log")
    .select(
      "id, action, details, created_at, organization_id, organizations(name), actor_user_id",
      { count: "exact" },
    )
    .order("created_at", { ascending: false })
    .range(page * PAGE, page * PAGE + PAGE - 1);
  if (sp.org && /^[0-9a-f-]{36}$/.test(sp.org)) q = q.eq("organization_id", sp.org);
  if (sp.action) q = q.ilike("action", `${sp.action.replace(/[%_]/g, "")}%`);
  if (sp.from && /^\d{4}-\d{2}-\d{2}$/.test(sp.from)) q = q.gte("created_at", sp.from);
  if (sp.to && /^\d{4}-\d{2}-\d{2}$/.test(sp.to)) q = q.lte("created_at", `${sp.to}T23:59:59Z`);
  const [{ data, count }, { data: orgs }] = await Promise.all([
    q,
    db.from("organizations").select("id, name").order("name"),
  ]);
  const actorIds = [
    ...new Set((data ?? []).map((l) => l.actor_user_id).filter((v): v is string => Boolean(v))),
  ];
  const { data: actors } = actorIds.length
    ? await db.from("profiles").select("id, email").in("id", actorIds)
    : { data: [] as Array<{ id: string; email: string | null }> };
  const actorEmail = new Map((actors ?? []).map((a) => [a.id, a.email]));

  const qs = (p: number) => {
    const s = new URLSearchParams(
      Object.entries({ ...sp, page: String(p) }).filter(([, v]) => v) as Array<[string, string]>,
    );
    return `/admin/audit?${s.toString()}`;
  };

  return (
    <>
      <PageHeader title={t("admin.nav.audit")} />
      <form className="flex flex-wrap items-end gap-2 px-6 pb-3" method="get">
        <NativeSelect
          name="org"
          defaultValue={sp.org ?? ""}
          className="w-56"
          aria-label={t("admin.customers.organization")}
        >
          <option value="">{t("admin.audit.allOrgs")}</option>
          {(orgs ?? []).map((o) => (
            <option key={o.id} value={o.id}>
              {o.name}
            </option>
          ))}
        </NativeSelect>
        <NativeSelect
          name="action"
          defaultValue={sp.action ?? ""}
          className="w-48"
          aria-label={t("admin.audit.action")}
        >
          <option value="">{t("admin.audit.allActions")}</option>
          {[
            "admin.",
            "billing.",
            "support.",
            "organization.",
            "invitation.",
            "module.",
            "data.",
          ].map((a) => (
            <option key={a} value={a}>
              {a}*
            </option>
          ))}
        </NativeSelect>
        <Input
          type="date"
          name="from"
          defaultValue={sp.from}
          className="w-40"
          aria-label={t("admin.audit.from")}
        />
        <Input
          type="date"
          name="to"
          defaultValue={sp.to}
          className="w-40"
          aria-label={t("admin.audit.to")}
        />
        <Button type="submit" variant="outline">
          {t("admin.audit.filter")}
        </Button>
      </form>
      <div className="border-y">
        <Table>
          <THead>
            <TR>
              <TH className="pl-6">{t("admin.audit.date")}</TH>
              <TH>{t("admin.customers.organization")}</TH>
              <TH>{t("admin.audit.actor")}</TH>
              <TH>{t("admin.audit.action")}</TH>
              <TH>{t("admin.audit.details")}</TH>
            </TR>
          </THead>
          <TBody>
            {(data ?? []).map((l) => (
              <TR key={l.id}>
                <TD className="text-muted-foreground pl-6 whitespace-nowrap">
                  {format.dateTime(new Date(l.created_at), "datetime")}
                </TD>
                <TD>{l.organizations?.name ?? "—"}</TD>
                <TD className="text-muted-foreground">
                  {(l.actor_user_id && actorEmail.get(l.actor_user_id)) || t("admin.audit.system")}
                </TD>
                <TD className="font-mono text-xs">{l.action}</TD>
                <TD className="text-muted-foreground max-w-md truncate font-mono text-xs">
                  {JSON.stringify(l.details)}
                </TD>
              </TR>
            ))}
            {(data ?? []).length === 0 ? (
              <TR>
                <TD colSpan={5} className="text-muted-foreground pl-6">
                  {t("admin.audit.empty")}
                </TD>
              </TR>
            ) : null}
          </TBody>
        </Table>
      </div>
      <div className="text-muted-foreground flex items-center justify-between px-6 pt-3 text-xs">
        <span>{t("table.rows", { count: count ?? 0 })}</span>
        <div className="flex gap-2">
          {page > 0 ? (
            <Link
              href={qs(page - 1)}
              className={buttonVariants({ size: "sm", variant: "outline" })}
            >
              {t("table.previous")}
            </Link>
          ) : null}
          {(count ?? 0) > (page + 1) * PAGE ? (
            <Link
              href={qs(page + 1)}
              className={buttonVariants({ size: "sm", variant: "outline" })}
            >
              {t("table.next")}
            </Link>
          ) : null}
        </div>
      </div>
    </>
  );
}
