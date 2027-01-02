"use client";

import { useState } from "react";
import { SITUACOES, type Reacao } from "@/content/abordagem";

/*
  Triângulo da TCC: pensamento, emoção e comportamento.
  A pessoa escolhe uma situação e alterna entre o pensamento automático e um
  pensamento mais equilibrado, vendo como a emoção e o comportamento mudam junto.
  As linhas tracejadas correm em ciclo (pensamento → emoção → comportamento → …)
  para mostrar que um alimenta o outro.
*/
type Modo = "automatico" | "equilibrado";

const VERTICES: { chave: keyof Reacao; rotulo: string }[] = [
  { chave: "pensamento", rotulo: "Pensamento" },
  { chave: "emocao", rotulo: "Emoção" },
  { chave: "comportamento", rotulo: "Comportamento" },
];

// Todos os textos possíveis de cada vértice e da situação. Ficam invisíveis,
// empilhados, só para reservar o espaço do maior e a página não "pular"
const TODOS_OS_TEXTOS = {
  pensamento: SITUACOES.flatMap((s) => [s.automatico.pensamento, s.equilibrado.pensamento]),
  emocao: SITUACOES.flatMap((s) => [s.automatico.emocao, s.equilibrado.emocao]),
  comportamento: SITUACOES.flatMap((s) => [s.automatico.comportamento, s.equilibrado.comportamento]),
  descricao: SITUACOES.map((s) => s.descricao),
};

function Reserva({ textos }: { textos: string[] }) {
  return textos.map((t) => (
    <span key={t} aria-hidden="true" className="invisible col-start-1 row-start-1">
      {t}
    </span>
  ));
}

const MODOS: { valor: Modo; rotulo: string; curto: string }[] = [
  { valor: "automatico", rotulo: "Pensamento automático", curto: "Automático" },
  { valor: "equilibrado", rotulo: "Pensamento equilibrado", curto: "Equilibrado" },
];

export function ThoughtCycle() {
  const [indice, setIndice] = useState(0);
  const [modo, setModo] = useState<Modo>("automatico");

  const situacao = SITUACOES[indice];
  const reacao = situacao[modo];
  const equilibrado = modo === "equilibrado";
  // Muda a cada escolha, para o texto novo entrar com a animação
  const chave = `${indice}-${modo}`;

  return (
    <div className="mt-[clamp(3rem,7vw,5rem)] grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-[clamp(2rem,6vw,6rem)]">
      {/* Escolhas */}
      <div>
        <h3 className="mb-3 text-t4">Pensamento, emoção e comportamento andam juntos</h3>
        <p className="mb-7 text-t1 text-pedra">
          Escolha uma situação e veja como um jeito diferente de pensar muda o que se sente e o
          que se faz.
        </p>

        <div role="group" aria-label="Escolha uma situação" className="mb-6 flex flex-wrap gap-2">
          {SITUACOES.map((s, i) => (
            <button
              key={s.rotulo}
              type="button"
              aria-pressed={i === indice}
              onClick={() => setIndice(i)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-t0 font-semibold transition-colors ${
                i === indice
                  ? "border-tinta bg-tinta text-papel"
                  : "border-linha bg-papel text-tinta hover:border-lilas"
              }`}
            >
              {s.rotulo}
            </button>
          ))}
        </div>

        <div
          role="group"
          aria-label="Tipo de pensamento"
          className="inline-flex rounded-full border border-linha bg-papel p-1"
        >
          {MODOS.map((m) => {
            const ativo = m.valor === modo;
            return (
              <button
                key={m.valor}
                type="button"
                aria-pressed={ativo}
                aria-label={m.rotulo}
                onClick={() => setModo(m.valor)}
                className={`cursor-pointer rounded-full px-4 py-2 text-t0 font-semibold transition-colors ${
                  ativo
                    ? m.valor === "equilibrado"
                      ? "bg-ameixa text-papel"
                      : "bg-tinta text-papel"
                    : "text-pedra hover:text-tinta"
                }`}
              >
                {/* No celular, o rótulo curto cabe numa linha */}
                <span className="md:hidden">{m.curto}</span>
                <span className="hidden md:inline">{m.rotulo}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Triângulo */}
      <div aria-live="polite">
        <p className="mx-auto mb-6 grid max-w-none text-center text-t1">
          <Reserva textos={TODOS_OS_TEXTOS.descricao.map((d) => `Situação: ${d}`)} />
          <span className="col-start-1 row-start-1">
            <span className="text-pedra">Situação: </span>
            {situacao.descricao}
          </span>
        </p>

        <div className="relative grid grid-cols-2 gap-x-3 gap-y-14 md:gap-x-6 md:gap-y-16">
          {/* Linhas do triângulo, correndo em ciclo */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className={`pointer-events-none absolute inset-0 h-full w-full transition-colors duration-500 ${equilibrado ? "text-ameixa/50" : "text-lilas"}`}
          >
            <path
              d="M50 20 L25 80 L75 80 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="6 8"
              vectorEffect="non-scaling-stroke"
              className="motion-safe:animate-fluxo"
            />
          </svg>

          {VERTICES.map((v, i) => (
            <div
              key={v.chave}
              className={`relative z-10 rounded-2xl border bg-papel p-4 text-center shadow-[0_8px_24px_-12px_rgba(35,26,58,0.25)] transition-colors duration-500 md:p-5 ${
                i === 0 ? "col-span-2 mx-auto w-full max-w-[19rem]" : ""
              } ${equilibrado ? "border-ameixa/40" : "border-linha"}`}
            >
              <p className="mb-1.5 text-t0 font-semibold text-pedra">{v.rotulo}</p>
              <p className="m-0 grid max-w-none font-display text-t2 leading-snug">
                <Reserva textos={TODOS_OS_TEXTOS[v.chave]} />
                <span
                  key={chave}
                  className={`col-start-1 row-start-1 motion-safe:animate-surgir ${
                    i === 0 && equilibrado ? "text-ameixa" : ""
                  }`}
                >
                  {reacao[v.chave]}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
