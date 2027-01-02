"use client";

import { useEffect, useRef, useState } from "react";
import { REESTRUTURACOES } from "@/content/abordagem";

/*
  Demonstração da TCC: um pensamento automático é digitado, riscado e,
  ao lado, aparece um jeito mais equilibrado de ver a mesma situação.
  Os exemplos se alternam sozinhos enquanto o card está na tela.

  - "completo": tudo visível, sem animação. É como o HTML sai do servidor
    (o que o Google lê) e como fica para quem prefere menos movimento.
  - As outras fases são as etapas da animação de cada exemplo.
*/
type Fase = "completo" | "automatico" | "pausa" | "riscando" | "alternativo" | "lendo";

const TEMPO = {
  letraAutomatico: 45,
  letraAlternativo: 28,
  pausaAntesDeRiscar: 700,
  risco: 750,
  leitura: 3600,
};

const prefereMenosMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ThoughtReframe() {
  const ref = useRef<HTMLDivElement>(null);
  const comecou = useRef(false);
  const [ativo, setAtivo] = useState(false);
  const [indice, setIndice] = useState(0);
  const [fase, setFase] = useState<Fase>("completo");
  const [letras, setLetras] = useState(0);
  const [letrasAlternativo, setLetrasAlternativo] = useState(0);

  const exemplo = REESTRUTURACOES[indice];

  // Só anima enquanto o card está na tela; começa na primeira vez que aparece
  useEffect(() => {
    const elemento = ref.current;
    if (!elemento) return;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (prefereMenosMovimento()) return;
        const visivel = entrada.intersectionRatio >= 0.5;
        if (visivel && !comecou.current) {
          comecou.current = true;
          setLetras(0);
          setLetrasAlternativo(0);
          setFase("automatico");
        }
        setAtivo(visivel);
      },
      { threshold: [0, 0.5] },
    );

    observador.observe(elemento);
    return () => observador.disconnect();
  }, []);

  // Avança a animação, passo a passo
  useEffect(() => {
    if (!ativo) return;
    let timer: ReturnType<typeof setTimeout> | undefined;

    switch (fase) {
      case "automatico":
        timer =
          letras < exemplo.automatico.length
            ? setTimeout(() => setLetras((n) => n + 1), TEMPO.letraAutomatico)
            : setTimeout(() => setFase("pausa"), 0);
        break;
      case "pausa":
        timer = setTimeout(() => setFase("riscando"), TEMPO.pausaAntesDeRiscar);
        break;
      case "riscando":
        timer = setTimeout(() => setFase("alternativo"), TEMPO.risco);
        break;
      case "alternativo":
        timer =
          letrasAlternativo < exemplo.alternativo.length
            ? setTimeout(() => setLetrasAlternativo((n) => n + 1), TEMPO.letraAlternativo)
            : setTimeout(() => setFase("lendo"), 0);
        break;
      case "lendo":
        timer = setTimeout(() => {
          setIndice((i) => (i + 1) % REESTRUTURACOES.length);
          setLetras(0);
          setLetrasAlternativo(0);
          setFase("automatico");
        }, TEMPO.leitura);
        break;
    }

    return () => clearTimeout(timer);
  }, [ativo, fase, letras, letrasAlternativo, exemplo]);

  function irPara(novo: number) {
    setIndice(novo);
    if (comecou.current && !prefereMenosMovimento()) {
      setLetras(0);
      setLetrasAlternativo(0);
      setFase("automatico");
    } else {
      setFase("completo");
    }
  }

  const completo = fase === "completo";
  const textoAutomatico = completo ? exemplo.automatico : exemplo.automatico.slice(0, letras);
  const riscado = ["riscando", "alternativo", "lendo", "completo"].includes(fase);
  const mostraAlternativo = ["alternativo", "lendo", "completo"].includes(fase);
  const textoAlternativo =
    completo || fase === "lendo" ? exemplo.alternativo : exemplo.alternativo.slice(0, letrasAlternativo);

  return (
    <div
      ref={ref}
      className="mt-[clamp(3rem,7vw,5rem)] rounded-3xl bg-papel p-[clamp(1.5rem,4vw,3rem)] shadow-[0_1px_2px_rgba(35,26,58,0.05),0_16px_40px_-16px_rgba(35,26,58,0.2)]"
    >
      <p className="mb-8 text-t1 text-pedra">
        Na prática, a TCC ajuda a perceber os pensamentos automáticos e a encontrar um jeito mais
        equilibrado de ver a mesma situação. Por exemplo:
      </p>

      {/* Versão para leitores de tela e para o Google: todos os exemplos, completos */}
      <ul className="sr-only">
        {REESTRUTURACOES.map((r) => (
          <li key={r.distorcao}>
            {r.distorcao}. Pensamento automático: “{r.automatico}” Um jeito mais equilibrado de
            ver: “{r.alternativo}”
          </li>
        ))}
      </ul>

      {/* Versão animada (só visual) */}
      <div aria-hidden="true" className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-8">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="text-t0 font-semibold">Pensamento automático</span>
            <span className="rounded-full bg-nevoa px-3 py-1 text-t0 text-ameixa">{exemplo.distorcao}</span>
          </div>
          {/* As versões invisíveis reservam o espaço do maior exemplo, para a página não "pular" */}
          <p className="m-0 grid max-w-none font-display text-t3 leading-snug md:text-t4">
            {REESTRUTURACOES.map((r) => (
              <span key={r.distorcao} className="invisible col-start-1 row-start-1">
                {r.automatico}
              </span>
            ))}
            <span className="col-start-1 row-start-1">
              <span
                className={`bg-[linear-gradient(var(--color-lilas),var(--color-lilas))] bg-no-repeat bg-[position:0_58%] ${riscado ? "bg-[length:100%_3px] text-pedra transition-[background-size,color] duration-700 ease-out" : "bg-[length:0%_3px]"}`}
              >
                {textoAutomatico}
              </span>
              {fase === "automatico" && <Cursor />}
            </span>
          </p>
        </div>

        <div className="flex justify-center text-lilas md:pt-10">
          <svg viewBox="0 0 24 24" className="size-8 rotate-90 md:rotate-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12h15M13 6l6 6-6 6" />
          </svg>
        </div>

        {/* Transições só na entrada: ao trocar de exemplo, o risco e o texto da direita somem na hora */}
        <div className={mostraAlternativo ? "opacity-100 transition-opacity duration-500" : "opacity-0"}>
          <p className="mb-3 text-t0 font-semibold">Um jeito mais equilibrado de ver</p>
          <p className="m-0 grid max-w-none font-display text-t3 leading-snug text-ameixa md:text-t4">
            {REESTRUTURACOES.map((r) => (
              <span key={r.distorcao} className="invisible col-start-1 row-start-1">
                {r.alternativo}
              </span>
            ))}
            <span className="col-start-1 row-start-1">
              {textoAlternativo}
              {fase === "alternativo" && <Cursor />}
            </span>
          </p>
        </div>
      </div>

      {/* Navegação entre os exemplos */}
      <div className="mt-8 flex gap-2">
        {REESTRUTURACOES.map((r, i) => (
          <button
            key={r.distorcao}
            type="button"
            onClick={() => irPara(i)}
            aria-label={`Ver exemplo ${i + 1}: ${r.distorcao}`}
            aria-pressed={i === indice}
            className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${i === indice ? "w-8 bg-ameixa" : "w-2.5 bg-linha hover:bg-lilas"}`}
          />
        ))}
      </div>
    </div>
  );
}

function Cursor() {
  return <span className="ml-0.5 inline-block h-[0.9em] w-0.5 translate-y-[0.12em] animate-piscar bg-ameixa" />;
}
