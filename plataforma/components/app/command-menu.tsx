"use client";

import { useEffect, useState, useTransition } from "react";
import { Command } from "cmdk";
import { Dialog as D } from "radix-ui";
import { Building2, Search, User } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { searchEntities, type SearchHit } from "@/lib/actions/search";

/** Buscador global con Ctrl/Cmd+K. */
export function CommandMenu({ slug }: { slug: string }) {
  const t = useTranslations();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [pending, start] = useTransition();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (query.trim().length < 2) return;
    const id = setTimeout(() => start(async () => setHits(await searchEntities(slug, query))), 200);
    return () => clearTimeout(id);
  }, [query, slug]);

  function go(hit: SearchHit) {
    setOpen(false);
    setQuery("");
    router.push(
      hit.type === "company"
        ? `/${slug}/companies?open=${hit.id}`
        : `/${slug}/contacts?open=${hit.id}`,
    );
  }

  const visible = query.trim().length >= 2 ? hits : [];
  const companies = visible.filter((h) => h.type === "company");
  const contacts = visible.filter((h) => h.type === "contact");

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="bg-surface text-muted-foreground hover:bg-muted flex h-8 w-full max-w-sm items-center gap-2 rounded-md border px-2.5 text-[13px]"
      >
        <Search className="size-4" />
        <span className="flex-1 text-left">{t("search.placeholder")}</span>
        <kbd className="bg-background hidden rounded border px-1.5 text-[11px] sm:inline">
          Ctrl K
        </kbd>
      </button>
      <D.Root open={open} onOpenChange={setOpen}>
        <D.Portal>
          <D.Overlay className="fixed inset-0 z-50 bg-black/30" />
          <D.Content className="bg-background fixed top-[15%] left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-lg border shadow-lg">
            <D.Title className="sr-only">{t("search.title")}</D.Title>
            <Command shouldFilter={false} label={t("search.title")}>
              <div className="flex items-center gap-2 border-b px-3">
                <Search className="text-muted-foreground size-4" />
                <Command.Input
                  value={query}
                  onValueChange={setQuery}
                  placeholder={t("search.placeholder")}
                  className="h-11 flex-1 bg-transparent text-[14px] outline-none"
                />
              </div>
              <Command.List className="max-h-80 overflow-y-auto p-1">
                {query.trim().length >= 2 && !pending && visible.length === 0 ? (
                  <Command.Empty className="text-muted-foreground px-3 py-6 text-center text-[13px]">
                    {t("search.empty")}
                  </Command.Empty>
                ) : null}
                {query.trim().length < 2 ? (
                  <p className="text-muted-foreground px-3 py-6 text-center text-[13px]">
                    {t("search.hint")}
                  </p>
                ) : null}
                {companies.length > 0 ? (
                  <Command.Group
                    heading={t("nav.companies")}
                    className="text-muted-foreground px-1 py-1 text-xs [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1"
                  >
                    {companies.map((h) => (
                      <Item key={h.id} hit={h} onSelect={() => go(h)} icon={<Building2 />} />
                    ))}
                  </Command.Group>
                ) : null}
                {contacts.length > 0 ? (
                  <Command.Group
                    heading={t("nav.contacts")}
                    className="text-muted-foreground px-1 py-1 text-xs [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1"
                  >
                    {contacts.map((h) => (
                      <Item key={h.id} hit={h} onSelect={() => go(h)} icon={<User />} />
                    ))}
                  </Command.Group>
                ) : null}
              </Command.List>
            </Command>
          </D.Content>
        </D.Portal>
      </D.Root>
    </>
  );
}

function Item({
  hit,
  onSelect,
  icon,
}: {
  hit: SearchHit;
  onSelect: () => void;
  icon: React.ReactNode;
}) {
  return (
    <Command.Item
      value={`${hit.type}-${hit.id}`}
      onSelect={onSelect}
      className="text-foreground data-[selected=true]:bg-muted [&_svg]:text-muted-foreground flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-[13px] [&_svg]:size-4"
    >
      {icon}
      <span className="truncate">{hit.title}</span>
      {hit.subtitle ? (
        <span className="text-muted-foreground ml-auto truncate text-xs">{hit.subtitle}</span>
      ) : null}
    </Command.Item>
  );
}
