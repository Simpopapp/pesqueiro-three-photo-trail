import { Link } from "@tanstack/react-router";

import { HOURS, formatHours } from "@/content/hours";
import { SITE } from "@/content/site";
import { Container } from "@/components/site/Container";
import { FishIcon } from "@/components/site/FishIcon";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-moss-deep text-on-deep">
      <Container className="grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3 font-display text-2xl font-light">
            <FishIcon className="h-5 w-auto text-brass" />
            <span>{SITE.name}</span>
          </div>
          <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-on-deep/70">
            {SITE.intro}
          </p>
          <p className="mt-4 font-sans text-sm text-on-deep/70">{SITE.traditionLine}</p>
        </div>

        <div className="md:col-span-3">
          <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-brass">
            Endereço
          </p>
          <p className="mt-3 font-sans text-sm leading-relaxed text-on-deep/80">
            {SITE.address}
          </p>
          <p className="mt-2 font-sans text-sm text-on-deep/60">CEP {SITE.cep}</p>
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block font-sans text-sm text-brass underline-offset-4 hover:underline"
          >
            Ver no mapa
          </a>
        </div>

        <div className="md:col-span-2">
          <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-brass">
            Horário
          </p>
          <ul className="mt-3 space-y-1 font-sans text-sm text-on-deep/80">
            {HOURS.filter((entry) => !entry.closed).map((entry) => (
              <li key={entry.day} className="tabular-nums">
                {entry.day.slice(0, 3)} · {formatHours(entry)}
              </li>
            ))}
            <li className="text-on-deep/50">Qua · Fechado</li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-brass">
            Fale com a gente
          </p>
          <a
            href={SITE.phoneHref}
            className="mt-3 block font-sans text-sm text-on-deep/80 hover:text-brass"
          >
            {SITE.phone}
          </a>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 block font-sans text-sm text-on-deep/80 hover:text-brass"
          >
            Instagram
          </a>
          <a
            href={SITE.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 block font-sans text-sm text-on-deep/80 hover:text-brass"
          >
            Facebook
          </a>

          <nav aria-label="Rodapé" className="mt-5 flex flex-col gap-1">
            <Link to="/pesca" className="font-sans text-xs text-on-deep/60 hover:text-brass">
              Pesque-pague
            </Link>
            <Link
              to="/cardapio"
              className="font-sans text-xs text-on-deep/60 hover:text-brass"
            >
              Cardápio
            </Link>
            <Link to="/eventos" className="font-sans text-xs text-on-deep/60 hover:text-brass">
              Eventos
            </Link>
            <Link
              to="/contato"
              className="font-sans text-xs text-on-deep/60 hover:text-brass"
            >
              Contato
            </Link>
          </nav>
        </div>
      </Container>

      <div className="border-t border-on-deep/15">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-5">
          <p className="font-sans text-xs text-on-deep/50">
            © {new Date().getFullYear()} {SITE.name}. {SITE.hoursNote}
          </p>
          <p className="font-sans text-xs text-on-deep/50">{SITE.priceNote}</p>
        </Container>
      </div>
    </footer>
  );
}
