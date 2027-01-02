"use client";

import { useEffect, useRef, useState } from "react";
import { Butterfly } from "@/components/decor/Butterfly";
import { FORMACAO } from "@/content/formacao";
import { useReveal } from "@/hooks/useReveal";

/*
  Formação como uma estante: cada curso é a lombada de um livro.
  Ao clicar, o livro sai da prateleira, voa para o centro e a capa se abre,
  mostrando a formação. Clicar fora, no "×" ou apertar Esc guarda o livro de volta.

  Os detalhes de todos os cursos também ficam numa lista no HTML (invisível na tela),
  para o Google e para leitores de tela.
*/

// Cor e altura de cada livro, para a estante parecer de verdade
const CORES = [
  "bg-tinta text-papel",
  "bg-ameixa text-papel",
  "bg-lilas text-tinta",
  "bg-nevoa text-tinta ring-1 ring-inset ring-linha",
  "bg-[#8b74d9] text-tinta",
  "bg-[#3d2f63] text-papel",
  "bg-[#d9ccff] text-tinta",
  "bg-pedra text-papel",
  "bg-[#a48cf0] text-tinta",
];
const ALTURAS = ["h-[92%]", "h-full", "h-[86%]", "h-[96%]", "h-[89%]", "h-full", "h-[97%]", "h-[90%]", "h-[88%]"];

const ENTRADA =
  "group-data-[estado=oculto]:translate-y-8 group-data-[estado=oculto]:opacity-0 group-data-[estado=visivel]:transition group-data-[estado=visivel]:duration-500 group-data-[estado=visivel]:ease-out group-data-[estado=visivel]:delay-(--atraso)";

/** Largura máxima, em px, do livro aberto (as duas páginas juntas). */
const LARGURA_ABERTO = 560;
/** Duração, em ms, de cada movimento: o voo e a abertura da capa. */
const VOO = 550;
const CAPA = 700;

type Fase = "saindo" | "voando" | "aberto" | "fechando" | "voltando";
type Retangulo = { x: number; y: number; w: number; h: number };
type Livro = { i: number; fase: Fase; origem: Retangulo; alvo: Retangulo };

export function Bookshelf() {
  const [livro, setLivro] = useState<Livro | null>(null);
  const [reduzido, setReduzido] = useState(false);
  const estante = useRef<HTMLDivElement>(null);
  const lombadas = useRef<(HTMLButtonElement | null)[]>([]);
  const fechar = useRef<HTMLButtonElement>(null);
  const livroAberto = useRef<HTMLDivElement>(null);
  const devolverFoco = useRef<number | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [ref, estado] = useReveal<HTMLDivElement>(0.3);

  useEffect(() => {
    setReduzido(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const lista = timers.current;
    return () => lista.forEach(clearTimeout);
  }, []);

  const depois = (ms: number, fn: () => void) => {
    timers.current.push(setTimeout(fn, reduzido ? 0 : ms));
  };
  const mudarFase = (fase: Fase) => setLivro((l) => (l ? { ...l, fase } : l));

  function abrir(i: number) {
    const caixa = estante.current?.getBoundingClientRect();
    const lombada = lombadas.current[i]?.getBoundingClientRect();
    if (!caixa || !lombada) return;

    // Livro fechado no alvo: metade direita do livro aberto, centralizado na estante
    const larguraAberto = Math.min(caixa.width, LARGURA_ABERTO);
    const alvo = { x: caixa.width / 2, y: 0, w: larguraAberto / 2, h: caixa.height };
    const origem = { x: lombada.left - caixa.left, y: lombada.top - caixa.top, w: lombada.width, h: lombada.height };

    setLivro({ i, fase: reduzido ? "aberto" : "saindo", origem, alvo });
    if (reduzido) return;
    // Dois quadros depois o livro começa a voar; quando chega, a capa abre
    requestAnimationFrame(() => requestAnimationFrame(() => mudarFase("voando")));
    depois(VOO, () => mudarFase("aberto"));
  }

  function guardar() {
    if (!livro) return;
    const i = livro.i;
    mudarFase("fechando");
    depois(CAPA, () => mudarFase("voltando"));
    depois(CAPA + VOO, () => {
      devolverFoco.current = i;
      setLivro(null);
    });
  }

  // Livro guardado: o foco volta para a lombada dele
  useEffect(() => {
    if (livro || devolverFoco.current === null) return;
    lombadas.current[devolverFoco.current]?.focus({ preventScroll: true });
    devolverFoco.current = null;
  }, [livro]);

  // Com o livro aberto: foco no botão de fechar; Esc ou clique fora guardam o livro
  const aberta = livro?.fase === "aberto";
  useEffect(() => {
    if (!aberta) return;
    fechar.current?.focus({ preventScroll: true });
    const aoTeclar = (e: KeyboardEvent) => e.key === "Escape" && guardar();
    const aoClicar = (e: PointerEvent) => {
      if (!livroAberto.current?.contains(e.target as Node)) guardar();
    };
    window.addEventListener("keydown", aoTeclar);
    document.addEventListener("pointerdown", aoClicar);
    return () => {
      window.removeEventListener("keydown", aoTeclar);
      document.removeEventListener("pointerdown", aoClicar);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aberta]);

  const aberto = livro?.fase === "aberto";
  const paginasVisiveis = aberto || livro?.fase === "fechando";
  const f = livro ? FORMACAO[livro.i] : null;

  // Posição do livro: na lombada (saindo/voltando) ou no centro (demais fases)
  let transformacao = "none";
  if (livro && (livro.fase === "saindo" || livro.fase === "voltando")) {
    const { origem: o, alvo: a } = livro;
    transformacao = `translate(${o.x - a.x}px, ${o.y - a.y}px) scale(${o.w / a.w}, ${o.h / a.h})`;
  }
  const emVoo = livro && livro.fase !== "saindo";

  return (
    <div ref={ref} data-estado={estado} className="group">
      <div ref={estante} className="relative">
        {/* Prateleira com os livros */}
        <div className="flex h-56 items-end gap-1 pt-4 md:h-64 md:gap-1.5">
          {FORMACAO.map((item, i) => {
            const fora = livro?.i === i;
            return (
              <div
                key={item.curso}
                style={{ "--atraso": `${i * 70}ms` } as React.CSSProperties}
                className={`flex h-full min-w-0 flex-1 items-end ${ENTRADA}`}
              >
                <button
                  ref={(el) => {
                    lombadas.current[i] = el;
                  }}
                  type="button"
                  aria-label={`Abrir o livro: ${item.curso}`}
                  aria-expanded={fora && aberto}
                  onClick={() => abrir(i)}
                  disabled={livro !== null && !fora}
                  className={`relative flex w-full cursor-pointer items-center justify-center rounded-t-[4px] rounded-b-[2px] px-0.5 py-6 shadow-[inset_-3px_0_0_rgba(0,0,0,0.12),inset_2px_0_0_rgba(255,255,255,0.15)] transition-[translate] duration-300 ease-out hover:-translate-y-2 disabled:cursor-default disabled:hover:translate-y-0 ${CORES[i % CORES.length]} ${ALTURAS[i % ALTURAS.length]} ${fora ? "invisible" : ""}`}
                >
                  {/* Detalhes da lombada */}
                  <span aria-hidden="true" className="absolute inset-x-1.5 top-2.5 h-px bg-current opacity-40" />
                  <span aria-hidden="true" className="absolute inset-x-1.5 top-3.5 h-px bg-current opacity-40" />
                  <span aria-hidden="true" className="absolute inset-x-1.5 bottom-2.5 h-px bg-current opacity-40" />
                  {/* Fitinha marcadora nos cursos em andamento */}
                  {item.emAndamento && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-3 right-1 h-5 w-2 bg-papel shadow-sm [clip-path:polygon(0_0,100%_0,100%_100%,50%_72%,0_100%)] md:right-2"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="block max-h-full rotate-180 overflow-hidden text-center text-[0.7rem] leading-tight font-semibold [text-wrap:balance] [writing-mode:vertical-rl] md:text-[0.85rem]"
                  >
                    {item.lombada}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
        <div aria-hidden="true" className="h-3 rounded-sm bg-linha shadow-[0_10px_16px_-8px_rgba(35,26,58,0.35)]" />

        {/* Fundo que desfoca a estante enquanto o livro está fora; clicar nele guarda o livro */}
        {livro && (
          <div
            aria-hidden="true"
            className={`absolute -inset-3 rounded-2xl bg-papel/75 backdrop-blur-[2px] transition-opacity duration-500 motion-reduce:transition-none ${
              livro.fase === "saindo" || livro.fase === "voltando" ? "opacity-0" : "opacity-100"
            }`}
          />
        )}

        {/* O livro que saiu da prateleira */}
        {livro && f && (
          <div
            ref={livroAberto}
            role="region"
            aria-label={f.curso}
            style={{
              left: livro.alvo.x,
              top: livro.alvo.y,
              width: livro.alvo.w,
              height: livro.alvo.h,
              transform: transformacao,
              transitionDuration: emVoo && !reduzido ? `${VOO}ms` : "0ms",
            }}
            className="absolute origin-top-left transition-transform ease-[cubic-bezier(0.3,0.7,0.2,1)] [perspective:1800px]"
          >
            {/* Página da direita: o nome da formação */}
            <div
              className={`absolute inset-0 flex flex-col justify-center rounded-r-md bg-papel py-5 pr-4 pl-4 shadow-[0_18px_40px_-16px_rgba(35,26,58,0.45),inset_8px_0_12px_-8px_rgba(35,26,58,0.25)] ring-1 ring-linha md:pr-6 md:pl-6 ${
                paginasVisiveis ? "" : "invisible"
              }`}
            >
              <button
                ref={fechar}
                type="button"
                onClick={guardar}
                aria-label="Guardar o livro na estante"
                className="absolute top-2 right-2 grid size-8 place-items-center rounded-full text-pedra transition-colors hover:bg-nevoa hover:text-tinta focus-visible:outline-2 focus-visible:outline-ameixa"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-none stroke-current stroke-2 [stroke-linecap:round]">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
              <div className={aberto ? "motion-safe:animate-surgir" : ""}>
                <h3 className="font-sans text-[0.95rem] leading-snug font-semibold [text-wrap:pretty] md:text-t2">
                  {f.curso}
                </h3>
                <p className="mt-2 mb-0 text-[0.85rem] leading-snug text-pedra md:text-t0">{f.instituicao}</p>
              </div>
            </div>

            {/* Capa: gira para a esquerda e, por dentro, vira a página da esquerda */}
            <div
              style={{ transitionDuration: reduzido ? "0ms" : `${CAPA}ms` }}
              className={`absolute inset-0 origin-left transition-transform ease-in-out [transform-style:preserve-3d] ${
                aberto ? "[transform:rotateY(-180deg)]" : ""
              }`}
            >
              {/* Frente da capa */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 flex items-center justify-center rounded-r-md p-4 text-center shadow-[inset_6px_0_0_rgba(0,0,0,0.12)] [backface-visibility:hidden] ${CORES[livro.i % CORES.length]}`}
              >
                <span className="absolute inset-3 rounded-sm border border-current opacity-30" />
                <span
                  className={`font-display text-t2 leading-tight transition-opacity duration-200 md:text-t3 ${
                    livro.fase === "saindo" || livro.fase === "voltando" ? "opacity-0" : "opacity-100"
                  }`}
                >
                  {f.lombada}
                </span>
              </div>
              {/* Verso da capa = página da esquerda */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-l-md bg-nevoa p-4 text-center shadow-[inset_-8px_0_12px_-8px_rgba(35,26,58,0.25)] ring-1 ring-linha [backface-visibility:hidden] [transform:rotateY(180deg)]"
              >
                {f.emAndamento ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-6 h-12 w-3 bg-ameixa [clip-path:polygon(0_0,100%_0,100%_100%,50%_78%,0_100%)]"
                    />
                    <span className="font-display text-t3 leading-tight text-ameixa">Em andamento</span>
                  </>
                ) : f.ano ? (
                  <>
                    <span className="text-t0 text-pedra">Concluído em</span>
                    <span className="font-display text-t5 leading-none font-light text-ameixa">{f.ano}</span>
                  </>
                ) : (
                  // Sem data conhecida: só a borboleta, sem inventar um ano
                  <Butterfly className="w-16" />
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Lista completa, invisível na tela: para o Google e para leitores de tela */}
      <ul className="sr-only">
        {FORMACAO.map((item) => (
          <li key={item.curso}>
            {item.curso}. {item.instituicao}.{" "}
            {item.emAndamento ? "Em andamento." : item.ano ? `Concluído em ${item.ano}.` : ""}
          </li>
        ))}
      </ul>
    </div>
  );
}
