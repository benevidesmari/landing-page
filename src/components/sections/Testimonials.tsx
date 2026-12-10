import { site } from "@/config/site";
import { DEPOIMENTOS, type Depoimento } from "@/content/depoimentos";

const formatoData = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" });

function TestimonialCard({ texto, autor, data, origem }: Depoimento) {
  const detalhes = [
    origem && `via ${origem}`,
    data && formatoData.format(new Date(`${data}T12:00:00`)),
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <li className="mb-6 break-inside-avoid rounded-[1.25rem] bg-papel px-7 pt-7 pb-6 shadow-[0_1px_2px_rgba(35,26,58,0.06),0_12px_32px_-8px_rgba(35,26,58,0.22)]">
      <figure>
        <span aria-hidden="true" className="mb-3 block font-display text-5xl leading-[0.6] text-lilas">
          “
        </span>
        <blockquote>
          <p className="mb-5 font-display text-t2 leading-[1.55]">{texto}</p>
        </blockquote>
        <figcaption className="flex items-center gap-3 border-t border-linha pt-4 text-t0 font-semibold">
          <span
            aria-hidden="true"
            className="grid size-9 flex-none place-items-center rounded-full bg-nevoa font-semibold text-ameixa"
          >
            {autor.trim().charAt(0).toUpperCase()}
          </span>
          <span>
            {autor}
            {detalhes && <span className="block font-normal text-pedra">{detalhes}</span>}
          </span>
        </figcaption>
      </figure>
    </li>
  );
}

export function Testimonials() {
  return (
    <section id="avaliacoes" aria-labelledby="aval-titulo" className="bg-lilas py-secao">
      <div className="mx-auto max-w-site px-gutter">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 id="aval-titulo" className="max-w-[12ch]">
            O que dizem os pacientes
          </h2>
          <p className="m-0 flex max-w-none items-center gap-5">
            <span className="font-display text-t6 leading-none font-light">{site.zenklub.nota}</span>
            <span className="max-w-[18ch] text-t1 leading-snug">
              <span aria-hidden="true" className="mb-1 block text-t2 tracking-widest text-tinta">
                ★★★★★
              </span>
              Média de {site.zenklub.avaliacoes} avaliações em {site.zenklub.atendimentos}{" "}
              atendimentos pela Zenklub
              <a
                href={site.perfis.zenklub}
                target="_blank"
                rel="noopener"
                className="mt-1.5 inline-block font-medium text-tinta underline underline-offset-4"
              >
                Ver perfil na Zenklub
              </a>
            </span>
          </p>
        </div>

        {DEPOIMENTOS.length > 0 && (
          <ul className="mt-[clamp(3rem,6vw,4.5rem)] columns-[3_18rem] gap-x-6">
            {DEPOIMENTOS.map((depoimento) => (
              <TestimonialCard key={`${depoimento.autor}-${depoimento.data}`} {...depoimento} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
