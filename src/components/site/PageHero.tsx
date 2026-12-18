import { Container } from "@/components/site/Container";
import { ImageFrame } from "@/components/site/ImageFrame";
import { SectionLabel } from "@/components/site/SectionLabel";

/** Abertura padrão das rotas internas. */
export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  alt,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  alt: string;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-sand">
      <Container className="grid gap-10 py-[clamp(3rem,6vw,5.5rem)] md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <SectionLabel accent>{eyebrow}</SectionLabel>
          <h1 className="mt-6 font-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-light leading-[0.95] text-foreground">
            {title}
          </h1>
          <p className="mt-6 max-w-xl font-sans text-lg leading-relaxed text-muted-foreground">
            {lead}
          </p>
        </div>

        <div className="md:col-span-5">
          <ImageFrame src={image} alt={alt} ratio="4 / 3" eager />
        </div>
      </Container>
    </header>
  );
}
