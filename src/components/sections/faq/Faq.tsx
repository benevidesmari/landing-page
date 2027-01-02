import { FaqChat } from "@/components/sections/faq/FaqChat";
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
    // Faixa colorida: alterna com as seções claras de Formação e Contato
    <section id="duvidas" aria-labelledby="duvidas-titulo" className="bg-nevoa py-secao">
      <JsonLd data={FAQ_SCHEMA} />
      <div className="mx-auto grid max-w-site gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-10 px-gutter md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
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
      </div>
    </section>
  );
}
