import { useEffect, useRef, useState } from "react";

/**
 * - "inicial": como veio do servidor, tudo visível (é o que o Google lê)
 * - "oculto":  fora da tela, pronto para animar quando aparecer
 * - "visivel": entrou na tela, os elementos aparecem com transição
 */
export type EstadoReveal = "inicial" | "oculto" | "visivel";

/**
 * Indica quando um elemento entra na tela, para animar o que está dentro dele.
 * Volta para "oculto" quando ele sai totalmente, e anima de novo na próxima vez.
 * Quem prefere menos movimento vê sempre tudo visível, sem animação.
 */
export function useReveal<T extends Element>(limiar = 0.35) {
  const ref = useRef<T>(null);
  const [estado, setEstado] = useState<EstadoReveal>("inicial");

  useEffect(() => {
    const elemento = ref.current;
    if (!elemento) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.intersectionRatio >= limiar) setEstado("visivel");
        else if (!entrada.isIntersecting) setEstado("oculto");
      },
      { threshold: [0, limiar] },
    );

    observador.observe(elemento);
    return () => observador.disconnect();
  }, [limiar]);

  return [ref, estado] as const;
}
