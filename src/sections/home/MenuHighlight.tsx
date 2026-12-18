import { Link } from "@tanstack/react-router";
import { Container } from "@/components/site/Container";
import { ImageFrame } from "@/components/site/ImageFrame";
import { MenuList } from "@/components/site/MenuList";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { IMG } from "@/content/images";
import { MENU_SECTIONS } from "@/content/menu";

export function MenuHighlight() {
  return (
    <Section id="sabores" className="bg-sand">
      <Container>
        <div className="grid items-start gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-5">
            <SectionLabel accent>Da água à mesa</SectionLabel>
            <h2 className="mt-6 font-display text-4xl leading-tight text-foreground md:text-6xl">A melhor pausa é para o almoço.</h2>
            <p className="mt-6 font-sans leading-relaxed text-muted-foreground">Peixe, comida caseira e porções para compartilhar. Conheça alguns dos sabores lembrados por quem já veio.</p>
            <figure className="mt-8">
              <ImageFrame src={IMG.tilapiaDish} alt="Prato de tilápia frita com arroz e limão sobre uma mesa de madeira" ratio="4 / 5" />
              <figcaption className="mt-3 font-sans text-xs text-muted-foreground">Imagem ilustrativa. Consulte a apresentação e a disponibilidade do dia.</figcaption>
            </figure>
            <Link to="/cardapio" className="mt-5 inline-flex min-h-11 items-center gap-3 font-sans text-sm font-medium text-moss underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss">
              Conhecer o cardápio<span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
          <MenuList sections={MENU_SECTIONS} className="md:col-span-7" />
        </div>
      </Container>
    </Section>
  );
}
