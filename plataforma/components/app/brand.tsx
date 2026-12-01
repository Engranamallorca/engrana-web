import { cn } from "@/lib/utils";

/** Marca tipográfica sobria (sin ilustraciones). */
export function Brand({ className, product }: { className?: string; product?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-semibold tracking-tight", className)}>
      <span
        aria-hidden
        className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-sm text-[12px] font-bold"
      >
        E
      </span>
      <span>{product ?? "Engrana"}</span>
    </span>
  );
}
