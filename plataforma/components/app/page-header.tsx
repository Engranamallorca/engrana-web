export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 px-6 pt-5 pb-4">
      <div className="grid gap-0.5">
        <h1 className="text-[17px] font-semibold tracking-tight">{title}</h1>
        {description ? <p className="text-muted-foreground text-[13px]">{description}</p> : null}
      </div>
      {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
    </div>
  );
}

/** Estado vacío: una frase útil y una acción. Sin dibujos. */
export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mx-6 flex flex-col items-start gap-2 rounded-lg border border-dashed px-6 py-10">
      <p className="text-[14px] font-medium">{title}</p>
      {description ? (
        <p className="text-muted-foreground max-w-prose text-[13px]">{description}</p>
      ) : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}
