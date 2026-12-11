"use client";

import { useEffect, useRef, useState } from "react";

/*
  Uma pausa para respirar: um círculo que cresce e diminui no ritmo da
  respiração, por três ciclos (pouco mais de meio minuto).
  Só começa quando a pessoa toca em "Começar". Para quem desativou as
  animações, o círculo fica parado e só o texto das etapas muda.
*/

type Etapa = { rotulo: string; segundos: number; escala: number };

const ETAPAS: Etapa[] = [
  { rotulo: "Inspira", segundos: 4, escala: 1 },
  { rotulo: "Segura", segundos: 2, escala: 1 },
  { rotulo: "Solta", segundos: 6, escala: 0.55 },
];
const CICLOS = 3;

type Estado = { tipo: "parado" } | { tipo: "respirando"; ciclo: number; etapa: number } | { tipo: "fim" };

export function BreathingPause() {
  const [estado, setEstado] = useState<Estado>({ tipo: "parado" });
  const [reduzido, setReduzido] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    setReduzido(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Avança para a próxima etapa quando o tempo da atual termina
  useEffect(() => {
    if (estado.tipo !== "respirando") return;
    const { ciclo, etapa } = estado;
    timer.current = setTimeout(() => {
      if (etapa < ETAPAS.length - 1) setEstado({ tipo: "respirando", ciclo, etapa: etapa + 1 });
      else if (ciclo < CICLOS - 1) setEstado({ tipo: "respirando", ciclo: ciclo + 1, etapa: 0 });
      else setEstado({ tipo: "fim" });
    }, ETAPAS[etapa].segundos * 1000);
    return () => clearTimeout(timer.current);
  }, [estado]);

  const atual = estado.tipo === "respirando" ? ETAPAS[estado.etapa] : null;
  // Sem animação, o círculo fica parado num tamanho médio
  const escala = reduzido ? 0.775 : atual ? atual.escala : 0.55;
  const duracao = atual ? atual.segundos : 1;

  const comecar = () => setEstado({ tipo: "respirando", ciclo: 0, etapa: 0 });

  return (
    <div className="grid items-center gap-10 rounded-3xl bg-tinta px-6 py-10 text-papel md:grid-cols-[minmax(0,1fr)_auto] md:gap-[clamp(2.5rem,6vw,6rem)] md:rounded-[2rem] md:px-[clamp(2.5rem,6vw,5rem)] md:py-14">
      <div className="text-center md:text-left">
        <h2 id="pausa-titulo" className="mb-4 text-papel">
          Antes de qualquer coisa, respira comigo
        </h2>

        {/* Altura reservada para os três textos possíveis, para nada pular */}
        <div className="grid text-t1 text-lilas" aria-live="polite">
          <p className={`col-start-1 row-start-1 m-0 ${estado.tipo === "parado" ? "" : "invisible"}`}>
            Três respirações lentas, em pouco mais de meio minuto. Siga o círculo.
          </p>
          <p className={`col-start-1 row-start-1 m-0 ${estado.tipo === "respirando" ? "" : "invisible"}`}>
            {estado.tipo === "respirando"
              ? `Respiração ${estado.ciclo + 1} de ${CICLOS}: ${ETAPAS[estado.etapa].rotulo.toLowerCase()}.`
              : "Respiração 1 de 3"}
          </p>
          <p className={`col-start-1 row-start-1 m-0 ${estado.tipo === "fim" ? "" : "invisible"}`}>
            Pronto. Repare em como você está agora, sem pressa.
          </p>
        </div>

        <button
          type="button"
          onClick={comecar}
          disabled={estado.tipo === "respirando"}
          className="btn mt-8 bg-lilas text-tinta hover:bg-papel disabled:cursor-default disabled:opacity-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lilas"
        >
          {estado.tipo === "fim" ? "Respirar de novo" : "Começar"}
        </button>
      </div>

      {/* O círculo: halo de fundo + círculo que respira, com a etapa escrita no meio */}
      <div aria-hidden="true" className="relative mx-auto grid size-[min(16rem,70vw)] place-items-center">
        <span className="absolute inset-0 rounded-full border border-lilas/25" />
        <span className="absolute inset-[22.5%] rounded-full border border-lilas/25" />
        <span
          style={{ transform: `scale(${escala})`, transitionDuration: `${duracao}s` }}
          className="absolute inset-0 rounded-full bg-lilas/80 shadow-[0_0_60px_rgb(185_160_255/0.45)] transition-transform ease-in-out"
        />
        <span className="relative font-display text-t3 text-tinta">{atual?.rotulo ?? ""}</span>
      </div>
    </div>
  );
}
