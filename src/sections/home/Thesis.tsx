import { Container } from "@/components/site/Container";
import { ContourLines } from "@/components/site/ContourLines";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { SPECIES } from "@/content/species";

export function Thesis() {
  return (
    <Section
      id="tempo-de-ficar"
      className="isolate overflow-hidden bg-sand text-foreground"
    >
      <ContourLines className="absolute -right-1/4 top-0 -z-10 h-full w-full text-line md:w-3/4" />

      <Container>
        <Reveal>
          <SectionLabel accent>O luxo de não ter pressa</SectionLabel>

          <h2 className="mt-8 max-w-5xl font-display text-[clamp(2.25rem,4.5vw,4rem)] font-light leading-[1.15] tracking-[-0.025em]">
            Tem dia que pede menos agenda. Mais margem de lago.
          </h2>

          <p className="mt-6 max-w-2xl font-sans text-lg leading-relaxed text-muted-foreground">
            Venha pela pescaria. Fique pela conversa, pela comida caseira e pelo prazer de
            passar o dia junto. Em Campinas, um convite para trocar a correria por tempo
            de verdade.
          </p>
        </Reveal>

        <dl className="mt-16 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-12">
          <Reveal>
            <div>
              <dt className="font-sans text-sm text-muted-foreground">
                De histórias à beira d’água
              </dt>
              <dd className="mt-3 max-w-xs font-display text-4xl font-light leading-tight text-moss">
                Mais de duas décadas
              </dd>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div>
              <dt className="font-sans text-sm text-muted-foreground">
                Espécies mencionadas
              </dt>
              <dd className="mt-3 font-display text-6xl font-light text-moss">
                {SPECIES.length}
              </dd>
              <p className="mt-3 font-sans text-sm text-muted-foreground">
                Confirme a disponibilidade antes de vir.
              </p>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div>
              <dt className="font-sans text-sm text-muted-foreground">
                avaliações no Google
              </dt>
              <dd className="mt-3 font-display text-6xl font-light text-moss">4,5</dd>
              <p className="mt-3 font-sans text-sm text-muted-foreground">
                Nota aproximada de referência; pode mudar.
              </p>
            </div>
          </Reveal>
        </dl>
      </Container>
    </Section>
  );
}
