import { FaqChat } from "@/components/sections/FaqChat";
import { JsonLd } from "@/components/seo/JsonLd";
import { PERGUNTAS } from "@/content/perguntas";

/** Marcação de perguntas frequentes (schema.org FAQPage) para os buscadores. */
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PERGUNTAS.map(({ pergunta, resposta }) => ({
    "@type": "Question",
    name: pergunta,
    acceptedAnswer: { "@type": "Answer", text: resposta },
  })),
};

export function Faq() {
  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-titulo"
      className="mx-auto grid max-w-site gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-10 px-gutter py-secao md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <JsonLd data={FAQ_SCHEMA} />
      <div className="self-start md:sticky md:top-28">
        <h2 id="duvidas-titulo" className="mb-4 max-w-[12ch]">
          Perguntas frequentes
        </h2>
        <p className="mb-0 text-t1 text-pedra">
          Toque em uma pergunta para ver a resposta. Se a sua dúvida não estiver aqui, é só me
          mandar uma mensagem.
        </p>
      </div>

      <FaqChat />
    </section>
  );
}
