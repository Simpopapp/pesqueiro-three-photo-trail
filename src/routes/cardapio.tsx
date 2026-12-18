import { createFileRoute } from "@tanstack/react-router";

import { Container } from "@/components/site/Container";
import { ImageFrame } from "@/components/site/ImageFrame";
import { MenuList } from "@/components/site/MenuList";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { MENU_SECTIONS, MENU_NOTE } from "@/content/menu";
import { PageHero } from "@/components/site/PageHero";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { IMG } from "@/content/images";
import { SITE, WHATSAPP_MESSAGES } from "@/content/site";

export const Route = createFileRoute("/cardapio")({
  head: () => ({
    meta: [
      { title: "Cardápio | Pesqueiro São Francisco" },
      {
        name: "description",
        content:
          "Os pratos mais pedidos do Pesqueiro São Francisco: tilápia, pacu, frango a passarinho e comida caseira.",
      },
      { property: "og:title", content: "Cardápio | Pesqueiro São Francisco" },
      {
        property: "og:description",
        content:
          "Tilápia, pacu, frango a passarinho e comida caseira feita no dia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CardapioPage,
});

function CardapioPage() {
  return (
    <>
      <PageHero
        eyebrow="Cardápio"
        title="Do lago para a mesa"
        lead="Peixe, porções e comida caseira para esticar a conversa. Conheça os itens citados por visitantes e confirme o cardápio do dia."
        image={IMG.tilapiaDish}
        alt="Prato de peixe frito com arroz e limão sobre mesa de madeira"
      />
      <Section id="cardapio">
        <Container>
          <SectionLabel accent>À mesa, sem pressa</SectionLabel>
          <h2 className="mt-5 font-display text-4xl text-foreground">Sabores para dividir</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Esta seleção vem de avaliações públicas, não de um cardápio oficial. Itens, preparos, acompanhamentos, bebidas e porções precisam ser confirmados com a equipe.</p>
          <MenuList sections={MENU_SECTIONS} className="mt-12" />
        </Container>
      </Section>
      <Section id="balcao" className="border-y border-line bg-sand">
        <Container className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <ImageFrame src={IMG.grill} alt="Preparo de comida na brasa, com grelha em destaque" ratio="4 / 3" />
          <div>
            <SectionLabel>No ritmo da cozinha</SectionLabel>
            <h2 className="mt-5 font-display text-4xl text-foreground">No balcão do pesqueiro</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">A comida caseira faz parte das lembranças de quem visita. Entre uma pescaria e outra, a proposta é sentar à mesa e dar tempo à conversa.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">Antes de vir almoçar, confirme os pratos disponíveis, os valores e o horário da cozinha. Se tiver alergias ou restrições alimentares, pergunte sobre ingredientes e preparo antes de pedir.</p>
          </div>
        </Container>
      </Section>
      <Section id="confirmar-cardapio">
        <Container>
          <aside className="border-l-2 border-clay bg-sand p-6" aria-label="Disponibilidade do cardápio">
            <p className="leading-relaxed text-foreground">{MENU_NOTE}</p>
          </aside>
          <h2 className="mt-10 font-display text-3xl text-foreground">O que tem de bom hoje?</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">Fale com a equipe para planejar seu almoço sem surpresas.</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <WhatsAppButton message={WHATSAPP_MESSAGES.cardapio}>Confirmar o cardápio do dia</WhatsAppButton>
            <a href={SITE.phoneHref} className="rounded-sm py-3 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">Ligar: {SITE.phone}</a>
          </div>
        </Container>
      </Section>
    </>
  );
}
