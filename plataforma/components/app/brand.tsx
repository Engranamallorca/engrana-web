import { cn } from "@/lib/utils";

/** Marca tipográfica sobria (sin ilustraciones). */
export function Brand({ className, product }: { className?: string; product?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-semibold tracking-tight", className)}>
      <span aria-hidden className="grid size-6 place-items-center rounded-sm bg-primary text-[12px] font-bold text-primary-foreground">
        E
      </span>
      <span>{product ?? "Engrana"}</span>
    </span>
  );
}
