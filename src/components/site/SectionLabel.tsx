import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  accent = false,
  className,
}: {
  children: ReactNode;
  accent?: boolean | undefined;
  className?: string | undefined;
}) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span
        aria-hidden
        className={cn("h-px w-12 shrink-0", accent ? "bg-clay" : "bg-line")}
      />
      <span className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
        {children}
      </span>
    </div>
  );
}
