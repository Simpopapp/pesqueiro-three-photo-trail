import { createFileRoute } from "@tanstack/react-router";

import { Container } from "@/components/site/Container";
import { FishIcon } from "@/components/site/FishIcon";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { FAQ } from "@/content/faq";
import { SPECIES, SPECIES_NOTE } from "@/content/species";
import { PageHero } from "@/components/site/PageHero";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { IMG } from "@/content/images";
import { SITE, WHATSAPP_MESSAGES } from "@/content/site";

export const Route = createFileRoute("/pesca")({
  head: () => ({
    meta: [
      { title: "Pesque-pague | Pesqueiro São Francisco" },
      {
        name: "description",
        content:
          "Como funciona a pesca no Pesqueiro São Francisco: períodos, espécies do lago e o que confirmar antes de ir.",
      },
      { property: "og:title", content: "Pesque-pague | Pesqueiro São Francisco" },
      {
        property: "og:description",
        content:
          "Períodos de pesca, espécies do lago e o que confirmar antes de sair de casa.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PescaPage,
});

function PescaPage() {
  return (
    <>
      <PageHero
        eyebrow="Pesque-pague"
        title="O peixe decide a hora"
        lead="Um dia à beira do lago começa sem pressa. Veja os períodos de referência e confirme as condições antes de vir."
        image={IMG.dock}
        alt="Pescador em pé na margem de um lago de pesca ao amanhecer"
      />
      <Section id="como-funciona">
        <Container>
          <SectionLabel accent>Da chegada à última fisgada</SectionLabel>
          <h2 className="mt-5 font-display text-4xl text-foreground">Como funciona</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              ["Chegar", "Antes de sair, confirme o funcionamento e a necessidade de reserva. Na chegada, converse com a equipe sobre as condições do dia."],
              ["Escolher o período", "Consulte diária e meia-diária, horários de entrada e saída e o que está incluído. Os valores abaixo são apenas referência."],
              ["Pescar e combinar a retirada", "Antes de lançar a linha, confirme as regras, quais peixes podem ser levados e se a retirada tem cobrança à parte."],
            ].map(([title, text], index) => (
              <li key={title} className="border-t border-line pt-5">
                <span className="font-display text-3xl text-moss" aria-hidden="true">0{index + 1}</span>
                <h3 className="mt-4 font-display text-2xl text-foreground">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>
      <Section id="especies" className="border-y border-line bg-sand">
        <Container>
          <SectionLabel>Conheça a pescaria</SectionLabel>
          <h2 className="mt-5 font-display text-4xl text-foreground">Quem pode aparecer na linha</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Espécies citadas em fontes públicas, ainda a confirmar com o pesqueiro. Não há garantia de captura ou disponibilidade.</p>
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SPECIES.map((species) => (
              <li key={species.name} className="flex items-center gap-5 border border-line bg-paper p-6">
                <FishIcon className="h-7 w-14 shrink-0 text-moss" />
                <h3 className="font-display text-2xl text-foreground">{species.name}</h3>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">Informação a confirmar: {SPECIES_NOTE}</p>
        </Container>
      </Section>
      <Section id="valores">
        <Container>
          <SectionLabel accent>Planeje sua visita</SectionLabel>
          <h2 className="mt-5 font-display text-4xl text-foreground">Valores de referência</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Estimativas de terceiros, não uma tabela oficial. Confirme duração de cada período, inclusões e eventuais cobranças extras.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[["Diária", "100"], ["Meia-diária", "80"]].map(([period, value]) => (
              <article key={period} className="border border-line bg-sand p-6 sm:p-8">
                <h3 className="font-display text-2xl text-foreground">{period}</h3>
                <p className="mt-4 font-display text-4xl text-foreground">~R$ {value}</p>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{SITE.priceNote}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>
      <Section id="o-que-levar" className="border-y border-line bg-sand">
        <Container>
          <SectionLabel>Na mochila</SectionLabel>
          <h2 className="mt-5 font-display text-4xl text-foreground">O que levar</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Uma lista para preparar o dia. Confirme com a equipe as regras sobre equipamentos, cadeiras e iscas antes da visita.</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["Chapéu e proteção solar", "Repelente", "Cadeira confortável", "Isca permitida pela equipe"].map((item) => (
              <li key={item} className="border-t border-line pt-4 font-medium text-foreground">{item}</li>
            ))}
          </ul>
        </Container>
      </Section>
      <Section id="duvidas">
        <Container>
          <SectionLabel>Antes de lançar a linha</SectionLabel>
          <h2 className="mt-5 font-display text-4xl text-foreground">Dúvidas de quem vem pescar</h2>
          <p className="mt-5 text-muted-foreground">Informações de referência: confirme as condições atuais com a equipe.</p>
          <div className="mt-8 border-t border-line">
            {FAQ.slice(0, 4).map((item) => (
              <details key={item.q} className="border-b border-line py-2">
                <summary className="cursor-pointer rounded-sm py-4 font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">{item.q}</summary>
                <p className="max-w-3xl pb-5 leading-relaxed text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <WhatsAppButton message={WHATSAPP_MESSAGES.pesca}>Falar sobre pesca</WhatsAppButton>
            <a href={SITE.phoneHref} className="rounded-sm py-3 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">Ligar: {SITE.phone}</a>
          </div>
        </Container>
      </Section>
    </>
  );
}
