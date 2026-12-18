import { Container } from "@/components/site/Container";
import { ImageFrame } from "@/components/site/ImageFrame";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { GALLERY, GALLERY_NOTE } from "@/content/gallery";

export function GalleryStrip() {
  return (
    <Section id="galeria" className="bg-paper">
      <Container>
        <Reveal>
          <SectionLabel accent>Um olhar por aqui</SectionLabel>
          <h2 className="mt-6 max-w-2xl font-display text-4xl leading-tight text-foreground md:text-6xl">
            Tem dias que pedem margem.
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-12 items-start gap-x-6 gap-y-10">
          {GALLERY.map((item, index) => (
            <Reveal
              key={item.src}
              delay={index * 60}
              className={`col-span-12 ${item.span}`}
            >
              <figure>
                <ImageFrame
                  src={item.src}
                  alt={item.alt}
                  eager={index === 0}
                  ratio={
                    index === 0 ? "7 / 5" : index === 1 ? "5 / 4" : "4 / 3"
                  }
                />
                <figcaption className="mt-3 font-sans text-sm text-muted-foreground">
                  <span aria-hidden="true" className="mr-3 text-clay">
                    0{index + 1}
                  </span>
                  {item.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 border-t border-line pt-5 font-sans text-xs leading-relaxed text-muted-foreground">
          {GALLERY_NOTE}
        </p>
      </Container>
    </Section>
  );
}
