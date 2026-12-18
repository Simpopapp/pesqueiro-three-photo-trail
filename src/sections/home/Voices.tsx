import { Container } from "@/components/site/Container";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { REPUTATION, REVIEWS } from "@/content/reviews";

export function Voices() {
  return (
    <Section id="vozes" className="bg-moss-deep text-on-deep">
      <Container>
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <p className="font-sans text-xs uppercase tracking-widest">
              Vozes da margem
            </p>
            <h2 className="mt-6 font-display text-4xl leading-tight md:text-5xl">
              O que fica de um dia aqui.
            </h2>
            <p className="mt-8 font-display text-8xl leading-none md:text-9xl">
              {REPUTATION.googleScore}
              <span className="ml-2 font-sans text-base">/ 5</span>
            </p>
            <p className="mt-4 font-sans text-sm leading-relaxed">
              Google · {REPUTATION.googleCount}
            </p>
            <p className="mt-3 font-sans text-sm leading-relaxed">
              Facebook · {REPUTATION.facebookScore} {REPUTATION.facebookCount}
            </p>
          </Reveal>
          <div className="md:col-span-7">
            <p className="mb-6 font-sans text-sm leading-relaxed">
              Sínteses de temas recorrentes em avaliações públicas, não
              depoimentos literais nem falas atribuídas a pessoas.
            </p>
            <ul>
              {REVIEWS.map((review, index) => (
                <li
                  key={review.quote}
                  className="border-t border-on-deep/30 py-7"
                >
                  <Reveal delay={index * 100}>
                    <p className="font-display text-2xl leading-snug md:text-3xl">
                      {review.quote}
                    </p>
                    <p className="mt-4 font-sans text-xs leading-relaxed">
                      {review.source}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t border-on-deep/30 pt-5 font-sans text-xs leading-relaxed">
          {REPUTATION.note}
        </p>
      </Container>
    </Section>
  );
}
