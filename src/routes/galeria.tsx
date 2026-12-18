import { SectionLabel } from "@/components/site/SectionLabel";
import { ImageFrame } from "@/components/site/ImageFrame";
import { GALLERY, GALLERY_NOTE } from "@/content/gallery";
import { createFileRoute } from "@tanstack/react-router";

import { Container } from "@/components/site/Container";
import { PageHero } from "@/components/site/PageHero";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { IMG } from "@/content/images";
import { WHATSAPP_MESSAGES } from "@/content/site";

export const Route = createFileRoute("/galeria")({
  head: () => ({
    meta: [
      { title: "Galeria | Pesqueiro São Francisco" },
      {
        name: "description",
        content:
          "Fotos do Pesqueiro São Francisco: lago, margem, mesa e o fim de tarde na Chácara São Rafael.",
      },
      { property: "og:title", content: "Galeria | Pesqueiro São Francisco" },
      {
        property: "og:description",
        content: "Lago, margem, mesa e o fim de tarde no pesqueiro.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GaleriaPage,
});

function GaleriaPage() {
  return (
    <>
      <PageHero
        eyebrow="Galeria"
        title="Um dia inteiro de imagem"
        lead="O pesqueiro visto de perto, da primeira linha lançada ao último copo."
        image={IMG.gallery5}
        alt="Área externa do pesqueiro com quiosques e árvores ao entardecer"
      />
      <section className="py-20 sm:py-28">
        <Container>
          <SectionLabel accent>Entre a margem e a mesa</SectionLabel>
          <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">Cada canto, uma pausa.</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Um passeio visual pelo clima que inspira este lugar. As imagens são referências; veja a nota abaixo antes de planejar sua visita.</p>
          <div className="mt-12 grid grid-cols-1 items-start gap-x-6 gap-y-10 md:grid-cols-12">
            {GALLERY.map((item, index) => (
              <figure key={item.src} className={`min-w-0 ${item.span}`}>
                <ImageFrame src={item.src} alt={item.alt} eager={index === 0} ratio={index === 1 ? "4 / 5" : index === 3 ? "1 / 1" : "4 / 3"} />
                <figcaption className="mt-4 flex items-baseline gap-3 border-t border-line pt-3">
                  <span aria-hidden="true" className="shrink-0 font-sans text-xs text-moss">{String(index + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 break-words font-display text-xl">{item.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>
      <section className="border-y border-line bg-sand py-20">
        <Container>
          <SectionLabel>Fora da galeria</SectionLabel>
          <h2 className="mt-6 font-display text-4xl leading-tight">O dia também tem outros sabores.</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Música ao vivo e encontros especiais podem fazer parte da programação. Consulte a equipe para saber o que está previsto para a sua visita.</p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <figure>
              <ImageFrame src={IMG.liveMusic} alt="Cena de referência de música ao vivo em um ambiente de lazer" ratio="4 / 3" />
              <figcaption className="mt-4 font-display text-xl">Música e boa companhia — consulte a programação.</figcaption>
            </figure>
            <figure>
              <ImageFrame src={IMG.grill} alt="Cena de referência de comida preparada na grelha" ratio="4 / 3" />
              <figcaption className="mt-4 font-display text-xl">O sabor do encontro — consulte o cardápio disponível.</figcaption>
            </figure>
          </div>
          <p role="note" className="mt-10 border-l-2 border-moss pl-5 text-sm leading-relaxed text-muted-foreground">{GALLERY_NOTE}</p>
        </Container>
      </section>
      <section className="py-20">
        <Container>
          <SectionLabel accent>Da imagem para o passeio</SectionLabel>
          <h2 className="mt-6 font-display text-4xl">Quer conhecer de perto?</h2>
          <p className="my-6 max-w-xl leading-relaxed text-muted-foreground">Tire suas dúvidas e confirme as condições para o dia da visita diretamente com o pesqueiro.</p>
          <WhatsAppButton message={WHATSAPP_MESSAGES.geral}>Falar com o pesqueiro</WhatsAppButton>
        </Container>
      </section>
    </>
  );
}
