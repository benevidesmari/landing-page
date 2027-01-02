"use client";

import { Butterfly } from "@/components/decor/Butterfly";
import { useReveal } from "@/hooks/useReveal";

type ArrivingButterflyProps = {
  className?: string;
};

/**
 * Borboleta que "chega voando" quando entra na tela: vem de baixo e da esquerda,
 * pequena e transparente, e pousa no lugar. Marca também o ponto final da linha
 * que percorre a página (atributo data-borboleta).
 */
export function ArrivingButterfly({ className = "" }: ArrivingButterflyProps) {
  const [ref, estado] = useReveal<HTMLSpanElement>(0.5);

  return (
    // O ponto de chegada fica parado (a linha mira nele); só o interior se move ao chegar
    <span data-borboleta aria-hidden="true" className={`block ${className}`}>
      <span
        ref={ref}
        data-estado={estado}
        className="block data-[estado=oculto]:-translate-x-12 data-[estado=oculto]:translate-y-16 data-[estado=oculto]:-rotate-25 data-[estado=oculto]:scale-50 data-[estado=oculto]:opacity-0 data-[estado=visivel]:transition data-[estado=visivel]:duration-[1400ms] data-[estado=visivel]:ease-[cubic-bezier(0.2,0.8,0.2,1)]"
      >
        <Butterfly className="h-auto w-full" />
      </span>
    </span>
  );
}
