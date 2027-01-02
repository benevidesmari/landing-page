import { RevealItem } from "@/components/ui/RevealItem";
import { site } from "@/config/site";
import { DEPOIMENTOS, type Depoimento } from "@/content/depoimentos";

const formatoData = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" });

/*
  Entrada "embaralhada": antes de aparecer, cada card fica deslocado, girado e
  transparente, como cartas espalhadas, e desliza para o lugar ao entrar na tela.
  Os valores são fixos (não aleatórios) para o HTML do servidor e o do navegador
  serem iguais.
*/
const ESPALHADO = [
  { x: -60, y: 90, giro: -9 },
  { x: 45, y: 140, giro: 7 },
  { x: -30, y: 70, giro: 5 },
  { x: 70, y: 110, giro: -6 },
  { x: -80, y: 150, giro: 10 },
  { x: 25, y: 80, giro: -8 },
  { x: 60, y: 130, giro: 6 },
  { x: -45, y: 100, giro: -5 },
  { x: 35, y: 120, giro: 8 },
];

const ENTRADA = [
  // Antes de aparecer: fora do lugar
  "data-[estado=oculto]:translate-x-(--x) data-[estado=oculto]:translate-y-(--y) data-[estado=oculto]:rotate-(--giro) data-[estado=oculto]:scale-90 data-[estado=oculto]:opacity-0",
  // Ao aparecer: volta para o lugar com um leve "assentar" no final
  "data-[estado=visivel]:transition data-[estado=visivel]:duration-700 data-[estado=visivel]:ease-[cubic-bezier(0.2,0.8,0.2,1.05)] data-[estado=visivel]:delay-(--atraso)",
].join(" ");

// Com o mouse sobre um card, os demais ficam desfocados e apagados.
// Só em aparelhos com mouse: no celular, o toque deixaria o desfoque "preso".
const DESFOQUE_VIZINHOS =
  "[@media(hover:hover)]:group-has-[figure:hover]/lista:not-hover:blur-[2px] [@media(hover:hover)]:group-has-[figure:hover]/lista:not-hover:opacity-60";

// No celular, o card desfoca e apaga conforme chega perto da borda de cima ou de baixo
// da tela (veja desfoque-nas-bordas no globals.css).
const DESFOQUE_NAS_BORDAS = "motion-safe:max-md:desfoque-nas-bordas";

function estiloDeEntrada(indice: number): React.CSSProperties {
  const { x, y, giro } = ESPALHADO[indice % ESPALHADO.length];
  return {
    "--x": `${x}px`,
    "--y": `${y}px`,
    "--giro": `${giro}deg`,
    "--atraso": `${(indice % 3) * 120}ms`,
  } as React.CSSProperties;
}

type TestimonialCardProps = Depoimento & { indice: number };

function TestimonialCard({ texto, autor, data, origem, indice }: TestimonialCardProps) {
  const detalhes = [
    origem && `via ${origem}`,
    data && formatoData.format(new Date(`${data}T12:00:00`)),
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <RevealItem style={estiloDeEntrada(indice)} className={`flex ${ENTRADA}`}>
      {/* Destaque ao passar o mouse (só em aparelhos com mouse) */}
      <figure className={`group/card flex w-full flex-col rounded-[1.25rem] bg-papel px-7 pt-7 pb-6 shadow-[0_1px_2px_rgba(35,26,58,0.06),0_12px_32px_-8px_rgba(35,26,58,0.22)] transition duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-[0_2px_4px_rgba(35,26,58,0.08),0_24px_48px_-12px_rgba(35,26,58,0.4)] ${DESFOQUE_VIZINHOS} ${DESFOQUE_NAS_BORDAS}`}>
        <span
          aria-hidden="true"
          className="mb-3 block font-display text-5xl leading-[0.6] text-lilas transition-colors duration-300 group-hover/card:text-ameixa"
        >
          “
        </span>
        <blockquote className="mb-5">
          <p className="m-0 font-display text-t2 leading-[1.55]">{texto}</p>
        </blockquote>
        <figcaption className="mt-auto flex items-center gap-3 border-t border-linha pt-4 text-t0 font-semibold">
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
    </RevealItem>
  );
}

export function Testimonials() {
  return (
    <section id="avaliacoes" aria-labelledby="aval-titulo" className="overflow-x-clip bg-lilas py-secao">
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
          // Grade: os cards de uma mesma linha têm a mesma altura e o nome fica sempre embaixo
          <ul className="group/lista mt-[clamp(3rem,6vw,4.5rem)] grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DEPOIMENTOS.map((depoimento, i) => (
              <TestimonialCard key={`${depoimento.autor}-${depoimento.data}`} {...depoimento} indice={i} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
