import { useState } from "react";

import { Link } from "@tanstack/react-router";

import { SITE } from "@/content/site";
import { FishIcon } from "@/components/site/FishIcon";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Pesqueiro" },
  { to: "/pesca", label: "Pesca" },
  { to: "/cardapio", label: "Cardápio" },
  { to: "/eventos", label: "Eventos" },
  { to: "/galeria", label: "Galeria" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/92 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[84rem] items-center justify-between gap-6 px-[clamp(1.25rem,5vw,4rem)] py-4">
        <Link
          to="/"
          className="flex items-center gap-3 font-display text-lg font-medium tracking-tight text-foreground"
        >
          <FishIcon className="h-4 w-auto text-clay" />
          <span className="leading-none">
            Pesqueiro
            <span className="block font-sans text-[0.625rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              São Francisco
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="font-sans text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  activeProps={{ className: "text-clay" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SITE.phoneHref}
            className="hidden font-sans text-sm font-medium text-foreground transition-colors hover:text-clay sm:inline"
          >
            {SITE.phone}
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-line font-sans text-xs font-medium uppercase tracking-[0.14em] text-foreground lg:hidden"
          >
            {open ? "Fechar" : "Menu"}
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        hidden={!open}
        className="border-t border-line bg-paper lg:hidden"
      >
        <ul className="mx-auto flex w-full max-w-[84rem] flex-col px-[clamp(1.25rem,5vw,4rem)] py-3">
          {NAV.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={() => setOpen(false)}
                className={cn(
                  "block border-b border-dashed border-line py-3 font-sans text-base text-foreground last:border-b-0",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
