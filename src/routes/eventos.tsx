import { SectionLabel } from "@/components/site/SectionLabel";
import { HoursPlate } from "@/components/site/HoursPlate";
import { createFileRoute } from "@tanstack/react-router";

import { Container } from "@/components/site/Container";
import { PageHero } from "@/components/site/PageHero";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { IMG } from "@/content/images";
import { WHATSAPP_MESSAGES } from "@/content/site";

export const Route = createFileRoute("/eventos")({
  head: () => ({
    meta: [
      { title: "Eventos e confraternizações | Pesqueiro São Francisco" },
      {
        name: "description",
        content:
          "Aniversários, confraternizações e almoços de empresa no Pesqueiro São Francisco, em Campinas.",
      },
      { property: "og:title", content: "Eventos e confraternizações | Pesqueiro São Francisco" },
      {
        property: "og:description",
        content:
          "Aniversários, confraternizações e almoços de empresa à beira do lago.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventosPage,
});

function EventosPage() {
  return (
    <>
      <PageHero
        eyebrow="Eventos"
        title="Seu grupo, nosso lago"
        lead="Aniversário, confraternização ou aquele domingo de empresa."
        image={IMG.eventTable}
        alt="Mesa longa ao ar livre posta para um almoço de grupo embaixo de árvores"
      />
      <section className="py-20 sm:py-28">
        <Container>
          <SectionLabel accent>Para que serve</SectionLabel>
          <h2 className="mt-6 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">Um bom motivo para reunir.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-12">
            {[
              { title: "Aniversário", text: "Troque a correria por uma mesa, boa conversa e um dia perto da natureza.", span: "md:col-span-7" },
              { title: "Confraternização de empresa", text: "Um encontro fora da rotina, com tempo para conversar longe do escritório.", span: "md:col-span-5" },
              { title: "Almoço de família", text: "Junte gerações à mesa e deixe o domingo acontecer sem pressa.", span: "md:col-span-5" },
              { title: "Dia de pesca em grupo", text: "Combine a pescaria com os amigos. Consulte as condições para o grupo antes de vir.", span: "md:col-span-7" },
            ].map((event, index) => (
              <article key={event.title} className={`border border-line bg-sand p-7 sm:p-10 ${event.span}`}>
                <p aria-hidden="true" className="font-sans text-sm text-moss">0{index + 1}</p>
                <h3 className="mt-6 font-display text-3xl">{event.title}</h3>
                <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">{event.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="border-y border-line bg-sand py-20">
        <Container className="grid gap-10 md:grid-cols-2">
          <div>
            <SectionLabel>O que a gente prepara</SectionLabel>
            <h2 className="mt-6 font-display text-4xl leading-tight">O encontro começa na conversa.</h2>
            <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">Fale com a gente para saber o espaço disponível para o seu grupo. A estrutura e o atendimento devem ser confirmados para a data escolhida.</p>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {[
              ["Mesas", "Combine a disposição e a disponibilidade para reunir o grupo."],
              ["Área coberta", "Consulte as opções de abrigo e o plano para dias de chuva."],
              ["Comida", "Converse sobre o cardápio, o serviço e as necessidades alimentares."],
              ["Espaço para o grupo", "Informe quantas pessoas vêm para confirmar o que pode ser organizado."],
            ].map(([title, text]) => (
              <div key={title} className="py-5">
                <dt className="font-display text-2xl">{title}</dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
      <section className="py-20 sm:py-28">
        <Container>
          <SectionLabel accent>Como reservar</SectionLabel>
          <h2 className="mt-6 font-display text-4xl">Três passos, sem complicar.</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              ["Conte a ideia", "Envie pelo WhatsApp a ocasião, a data desejada e a previsão de pessoas."],
              ["Acerte os detalhes", "Consulte disponibilidade, estrutura, alimentação e valores diretamente com a equipe."],
              ["Confirme com a equipe", "Finalize os combinados e as condições da reserva antes de convidar o grupo."],
            ].map(([title, text], index) => (
              <li key={title} className="border-t border-line pt-6">
                <span aria-hidden="true" className="font-sans text-sm text-moss">0{index + 1}</span>
                <h3 className="mt-4 font-display text-2xl">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <section className="border-t border-line bg-sand py-16">
        <Container className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <SectionLabel>Vamos combinar?</SectionLabel>
            <h2 className="mt-6 font-display text-4xl">Seu próximo encontro pode ser aqui.</h2>
            <p className="my-6 max-w-lg leading-relaxed text-muted-foreground">Os horários abaixo são de funcionamento do pesqueiro. Para eventos, confirme a data e os horários diretamente com a equipe. A mensagem inicia uma conversa; não garante uma reserva.</p>
            <WhatsAppButton message={WHATSAPP_MESSAGES.eventos}>Falar sobre eventos</WhatsAppButton>
          </div>
          <HoursPlate />
        </Container>
      </section>
    </>
  );
}
