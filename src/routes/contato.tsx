import { createFileRoute } from "@tanstack/react-router";

import { Container } from "@/components/site/Container";
import { HoursPlate } from "@/components/site/HoursPlate";
import { MapPanel } from "@/components/site/MapPanel";
import { PageHero } from "@/components/site/PageHero";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { IMG } from "@/content/images";
import { SITE, WHATSAPP_MESSAGES } from "@/content/site";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato e como chegar | Pesqueiro São Francisco" },
      {
        name: "description",
        content:
          "Telefone, WhatsApp, endereço e horário do Pesqueiro São Francisco em Campinas.",
      },
      { property: "og:title", content: "Contato e como chegar | Pesqueiro São Francisco" },
      {
        property: "og:description",
        content: "Telefone, WhatsApp, endereço e horário de funcionamento.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contato"
        title="A gente atende o telefone"
        lead="Dúvida sobre pesca, cardápio ou evento: uma ligação resolve."
        image={IMG.familyDay}
        alt="Família com crianças caminhando por um caminho de terra entre árvores"
      />

      <Container className="grid gap-10 py-16 md:grid-cols-2">
        <div className="space-y-6">
          <div>
            <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Telefone
            </p>
            <a
              href={SITE.phoneHref}
              className="mt-2 block font-display text-3xl font-light text-foreground hover:text-clay"
            >
              {SITE.phone}
            </a>
          </div>
          <WhatsAppButton message={WHATSAPP_MESSAGES.reserva}>
            Chamar no WhatsApp
          </WhatsAppButton>
        </div>

        <HoursPlate />
      </Container>

      <Container className="pb-16">
        <MapPanel />
      </Container>
    </>
  );
}
