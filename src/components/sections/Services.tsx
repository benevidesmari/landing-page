import { AVALIACAO_BARIATRICA, SERVICOS } from "@/content/servicos";
import { linkWhatsapp } from "@/lib/whatsapp";

export function Services() {
  return (
    <section
      id="atendimentos"
      aria-labelledby="atend-titulo"
      className="mx-auto max-w-site px-gutter py-secao"
    >
      <h2 id="atend-titulo" className="mb-12">
        Com o que posso ajudar
      </h2>

      <ul className="grid md:grid-cols-2 md:gap-x-[clamp(2rem,6vw,6rem)]">
        {SERVICOS.map((servico) => (
          <li
            key={servico.titulo}
            className="grid gap-1 border-t border-linha py-7 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-6"
          >
            <h3>{servico.titulo}</h3>
            <p className="mt-[0.2rem] mb-0 text-t1 text-pedra">{servico.descricao}</p>
          </li>
        ))}
      </ul>

      <aside
        aria-labelledby="bari-titulo"
        className="relative mt-16 grid items-start gap-8 overflow-hidden rounded-3xl bg-tinta p-[clamp(2rem,5vw,3.5rem)] text-papel md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-x-16"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-16 size-88 rounded-full bg-lilas opacity-14"
        />
        <div className="relative">
          <h3 id="bari-titulo" className="mb-4 max-w-[22ch] text-t4">
            {AVALIACAO_BARIATRICA.titulo}
          </h3>
          <p className="mb-0 text-[#d8d0ee]">{AVALIACAO_BARIATRICA.descricao}</p>
        </div>
        <a
          href={linkWhatsapp(AVALIACAO_BARIATRICA.mensagemWhatsapp)}
          target="_blank"
          rel="noopener"
          className="btn relative justify-self-start bg-lilas text-tinta hover:bg-papel"
        >
          Saber sobre o laudo
        </a>
      </aside>
    </section>
  );
}
