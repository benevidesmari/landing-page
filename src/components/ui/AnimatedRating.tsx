"use client";

import { useCountUp } from "@/hooks/useCountUp";

type AnimatedRatingProps = {
  /** Nota de 1 a 5. */
  nota: number;
  duracao?: number;
};

const formato = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** Nota que sobe de 1 até `nota`, acendendo as estrelas uma a uma, quando aparece na tela. */
export function AnimatedRating({ nota, duracao = 1200 }: AnimatedRatingProps) {
  const [ref, atual] = useCountUp<HTMLSpanElement>(nota, { duracao });

  return (
    <span ref={ref}>
      {/* Valor real para o Google e leitores de tela; a animação é só visual */}
      <span className="sr-only">
        {formato.format(nota)} de 5 estrelas
      </span>
      <span aria-hidden="true">
        <span className="tabular-nums">{formato.format(atual)}</span>
        <span className="ml-1.5 align-middle text-[0.6em] tracking-widest">
          {[1, 2, 3, 4, 5].map((estrela) => (
            <span
              key={estrela}
              className={`transition-colors duration-200 ${estrela <= atual ? "text-ameixa" : "text-ameixa/20"}`}
            >
              ★
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}
