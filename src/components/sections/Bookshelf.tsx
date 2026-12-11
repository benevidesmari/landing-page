"use client";

import { useRef, useState } from "react";
import { FORMACAO } from "@/content/formacao";
import { useReveal } from "@/hooks/useReveal";

/*
  Formação como uma estante: cada curso é a lombada de um livro.
  Ao clicar (ou usar as setas do teclado), o livro sai um pouco da prateleira
  e os detalhes aparecem embaixo.

  Funciona como um conjunto de abas (role="tablist"): os detalhes de todos os
  cursos ficam no HTML, só os não selecionados ficam invisíveis.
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
const ALTURAS = ["h-[92%]", "h-full", "h-[86%]", "h-[96%]", "h-[89%]", "h-full", "h-[84%]", "h-[94%]", "h-[88%]"];

const ENTRADA =
  "group-data-[estado=oculto]:translate-y-8 group-data-[estado=oculto]:opacity-0 group-data-[estado=visivel]:transition group-data-[estado=visivel]:duration-500 group-data-[estado=visivel]:ease-out group-data-[estado=visivel]:delay-(--atraso)";

export function Bookshelf() {
  const [selecionado, setSelecionado] = useState(0);
  const livros = useRef<(HTMLButtonElement | null)[]>([]);
  const [ref, estado] = useReveal<HTMLDivElement>(0.3);

  // Setas do teclado passam de um livro para outro, como em abas
  function aoTeclar(e: React.KeyboardEvent, i: number) {
    const total = FORMACAO.length;
    const teclas: Record<string, number> = {
      ArrowRight: (i + 1) % total,
      ArrowDown: (i + 1) % total,
      ArrowLeft: (i - 1 + total) % total,
      ArrowUp: (i - 1 + total) % total,
      Home: 0,
      End: total - 1,
    };
    if (!(e.key in teclas)) return;
    e.preventDefault();
    const novo = teclas[e.key];
    setSelecionado(novo);
    livros.current[novo]?.focus();
  }

  return (
    <div ref={ref} data-estado={estado} className="group">
      {/* Prateleira com os livros */}
      <div
        role="tablist"
        aria-label="Formação e certificações"
        className="flex h-56 items-end gap-1 pt-4 md:h-64 md:gap-1.5"
      >
        {FORMACAO.map((f, i) => {
          const ativo = i === selecionado;
          return (
            <div
              key={f.curso}
              style={{ "--atraso": `${i * 70}ms` } as React.CSSProperties}
              className={`flex h-full min-w-0 flex-1 items-end ${ENTRADA}`}
            >
              <button
                ref={(el) => {
                  livros.current[i] = el;
                }}
                role="tab"
                id={`livro-${i}`}
                aria-selected={ativo}
                aria-controls={`livro-painel-${i}`}
                tabIndex={ativo ? 0 : -1}
                onClick={() => setSelecionado(i)}
                onKeyDown={(e) => aoTeclar(e, i)}
                className={`relative flex w-full cursor-pointer items-center justify-center rounded-t-[4px] rounded-b-[2px] px-0.5 py-6 shadow-[inset_-3px_0_0_rgba(0,0,0,0.12),inset_2px_0_0_rgba(255,255,255,0.15)] transition-[translate,box-shadow] duration-300 ease-out ${CORES[i % CORES.length]} ${ALTURAS[i % ALTURAS.length]} ${
                  ativo
                    ? "-translate-y-4 shadow-[inset_-3px_0_0_rgba(0,0,0,0.12),0_14px_20px_-10px_rgba(35,26,58,0.5)]"
                    : "hover:-translate-y-2"
                }`}
              >
                {/* Detalhes da lombada */}
                <span aria-hidden="true" className="absolute inset-x-1.5 top-2.5 h-px bg-current opacity-40" />
                <span aria-hidden="true" className="absolute inset-x-1.5 top-3.5 h-px bg-current opacity-40" />
                <span aria-hidden="true" className="absolute inset-x-1.5 bottom-2.5 h-px bg-current opacity-40" />
                {/* Fitinha marcadora nos cursos em andamento */}
                {f.emAndamento && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 right-1 h-5 w-2 bg-papel shadow-sm [clip-path:polygon(0_0,100%_0,100%_100%,50%_72%,0_100%)] md:right-2"
                  />
                )}
                <span className="block max-h-full rotate-180 overflow-hidden text-[0.7rem] leading-tight font-semibold text-ellipsis whitespace-nowrap [writing-mode:vertical-rl] md:text-[0.85rem]">
                  {f.lombada}
                </span>
              </button>
            </div>
          );
        })}
      </div>
      <div
        aria-hidden="true"
        className="h-3 rounded-sm bg-linha shadow-[0_10px_16px_-8px_rgba(35,26,58,0.35)]"
      />

      {/* Detalhes do livro selecionado. Os outros ficam empilhados e invisíveis,
          reservando o espaço do maior para a página não "pular" */}
      <div className="mt-8 grid">
        {FORMACAO.map((f, i) => {
          const ativo = i === selecionado;
          return (
            <div
              key={f.curso}
              role="tabpanel"
              id={`livro-painel-${i}`}
              aria-labelledby={`livro-${i}`}
              className={`col-start-1 row-start-1 ${ativo ? "motion-safe:animate-surgir" : "invisible"}`}
            >
              {(f.emAndamento || f.ano) && (
                <p
                  className={`mb-3 inline-block rounded-full px-3 py-1 text-t0 font-semibold ${f.emAndamento ? "bg-lilas/35 text-tinta" : "bg-nevoa text-ameixa"}`}
                >
                  {f.emAndamento ? "Em andamento" : f.ano}
                </p>
              )}
              <h3 className="font-sans text-t3 leading-snug font-semibold">{f.curso}</h3>
              <p className="mt-1 mb-0 text-t1 text-pedra">{f.instituicao}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
