"use client";

import { useCountUp } from "@/hooks/useCountUp";

type CountUpProps = {
  valor: number;
  duracao?: number;
};

/** Número que conta de 1 até `valor` quando aparece na tela. */
export function CountUp({ valor, duracao }: CountUpProps) {
  const [ref, atual] = useCountUp<HTMLSpanElement>(valor, { duracao });

  return (
    <span ref={ref}>
      {/* Valor real para o Google e leitores de tela; a contagem é só visual */}
      <span className="sr-only">{valor}</span>
      <span aria-hidden="true" className="tabular-nums">
        {atual}
      </span>
    </span>
  );
}
