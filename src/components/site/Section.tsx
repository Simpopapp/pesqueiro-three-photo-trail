import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Section({
  id,
  className,
  children,
}: {
  id?: string | undefined;
  className?: string | undefined;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("relative py-[clamp(5rem,12vw,11rem)]", className)}>
      {children}
    </section>
  );
}
