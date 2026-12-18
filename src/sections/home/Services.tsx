import { Link } from "@tanstack/react-router";
import { Container } from "@/components/site/Container";
import { ImageFrame } from "@/components/site/ImageFrame";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { SERVICES } from "@/content/services";

export function Services() {
  return (
    <Section id="servicos" className="bg-paper">
      <Container>
        <Reveal>
          <SectionLabel>À sua maneira</SectionLabel>
          <h2 className="mt-6 max-w-3xl font-display text-4xl leading-tight text-foreground md:text-6xl">
            Um lugar. Muitos jeitos de ficar.
          </h2>
          <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-muted-foreground">
            Venha pela pescaria, fique para o almoço. Ou reúna quem faz o seu dia valer a pena.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-x-10 md:gap-y-12">
          {SERVICES.map((service, index) => (
            <Reveal
              key={service.slug}
              delay={index * 80}
              className={index === 0 ? "md:col-span-7 md:row-span-2" : "md:col-span-5"}
            >
              <article>
                <ImageFrame src={service.image} alt={service.alt} ratio={index === 0 ? "4 / 5" : "16 / 7"} />
                <div className="mt-5 flex items-baseline gap-4">
                  <span className="font-sans text-xs uppercase tracking-widest text-clay">{service.index}</span>
                  <h3 className="font-display text-3xl text-foreground md:text-4xl">{service.title}</h3>
                </div>
                <p className="mt-4 max-w-lg font-sans leading-relaxed text-muted-foreground">{service.blurb}</p>
                <Link to={service.to} className="mt-3 inline-flex min-h-11 items-center gap-3 font-sans text-sm font-medium text-moss underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss">
                  {service.cta}<span aria-hidden="true">↗</span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
