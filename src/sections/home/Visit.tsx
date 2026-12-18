import { Container } from "@/components/site/Container";
import { HoursPlate } from "@/components/site/HoursPlate";
import { MapPanel } from "@/components/site/MapPanel";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { SITE, WHATSAPP_MESSAGES } from "@/content/site";

export function Visit() {
  return (
    <Section id="visite" className="scroll-mt-24 bg-sand">
      <Container>
        <Reveal>
          <SectionLabel accent>Visite</SectionLabel>
          <h2 className="mt-6 max-w-3xl font-display text-4xl leading-tight text-foreground md:text-6xl">
            Seu próximo respiro tem endereço.
          </h2>
          <p className="mt-5 max-w-xl font-sans leading-relaxed text-muted-foreground">
            Em Campinas, um encontro com a natureza. Confira os horários e trace
            seu caminho antes de sair.
          </p>
        </Reveal>
        <div className="mt-12 grid items-start gap-6 lg:grid-cols-12">
          <HoursPlate className="min-w-0 lg:col-span-5" />
          <MapPanel className="min-w-0 lg:col-span-7" />
        </div>
        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p className="max-w-md font-sans text-sm leading-relaxed text-muted-foreground">
            Vai reunir a turma? Confirme disponibilidade e combine sua visita
            com a equipe.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={SITE.phoneHref}
              className="inline-flex min-h-11 items-center font-sans text-sm font-medium text-moss underline underline-offset-4"
            >
              {SITE.phone}
            </a>
            <WhatsAppButton message={WHATSAPP_MESSAGES.reserva}>
              Combinar uma visita
            </WhatsAppButton>
          </div>
        </div>
      </Container>
    </Section>
  );
}
