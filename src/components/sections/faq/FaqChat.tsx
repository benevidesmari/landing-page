"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import fotoSobre from "@/assets/images/francisca-sobre.jpg";
import { PERGUNTAS } from "@/content/perguntas";

/** Tempo, em ms, que os três pontinhos de "digitando" aparecem antes da resposta. */
const DIGITANDO_MS = 800;

/**
 * Perguntas frequentes em formato de conversa. Cada pergunta é um balão que a
 * pessoa toca; a resposta da Francisca chega em seguida, depois de um breve
 * "digitando…". Todas as respostas já estão no HTML (só ficam recolhidas),
 * então o Google lê tudo.
 */
export function FaqChat() {
  const [abertas, setAbertas] = useState<string[]>([PERGUNTAS[0].id]);
  const [digitando, setDigitando] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const alternar = (id: string) => {
    if (abertas.includes(id)) {
      setAbertas((lista) => lista.filter((a) => a !== id));
      return;
    }
    setAbertas((lista) => [...lista, id]);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearTimeout(timer.current);
    setDigitando(id);
    timer.current = setTimeout(() => setDigitando(null), DIGITANDO_MS);
  };

  return (
    <ul className="flex flex-col gap-4 rounded-3xl bg-papel p-4 shadow-[0_12px_32px_-12px_rgba(35,26,58,0.18)] sm:p-6 md:rounded-[2rem] md:p-8">
      {PERGUNTAS.map(({ id, pergunta, resposta }) => {
        const aberta = abertas.includes(id);
        const esperando = digitando === id;
        return (
          <li key={id} className="flex flex-col gap-3">
            {/* Balão de quem visita: à direita */}
            <h3 className="m-0 max-w-[88%] self-end text-right font-sans text-[1rem] leading-snug font-medium md:text-t1">
              <button
                type="button"
                id={`pergunta-${id}`}
                aria-expanded={aberta}
                aria-controls={`resposta-${id}`}
                onClick={() => alternar(id)}
                className={`max-w-[40ch] rounded-2xl rounded-br-sm px-4 py-3 text-left [text-wrap:wrap] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ameixa ${
                  aberta ? "bg-ameixa text-papel" : "bg-lilas text-tinta hover:bg-ameixa hover:text-papel"
                }`}
              >
                {pergunta}
              </button>
            </h3>

            {/* Balão da Francisca: à esquerda, com a foto. Recolhido quando fechado. */}
            <div
              id={`resposta-${id}`}
              role="region"
              aria-labelledby={`pergunta-${id}`}
              className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                aberta ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden" inert={!aberta}>
                <div className="flex items-end gap-2 pb-1">
                  <Image
                    src={fotoSobre}
                    alt=""
                    sizes="36px"
                    className="size-9 flex-none rounded-full object-cover object-top"
                  />
                  <div className="max-w-[46ch] rounded-2xl rounded-bl-sm bg-nevoa px-4 py-3 text-[0.95rem] text-tinta md:text-base">
                    {esperando ? (
                      // "Digitando…": três pontinhos antes da resposta chegar
                      <span aria-hidden="true" className="flex h-[1.6em] items-center gap-1">
                        {[0, 150, 300].map((atraso) => (
                          <span
                            key={atraso}
                            style={{ animationDelay: `${atraso}ms` }}
                            className="size-2 rounded-full bg-pedra motion-safe:animate-pontinhos"
                          />
                        ))}
                      </span>
                    ) : null}
                    <p className={`m-0 ${esperando ? "sr-only" : aberta ? "motion-safe:animate-surgir" : ""}`}>
                      {resposta}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
