import { useEffect, useRef, useState } from "react";

type Opcoes = {
  /** Valor de onde a contagem começa. */
  inicio?: number;
  /** Duração da contagem, em milissegundos. */
  duracao?: number;
};

/**
 * Conta de `inicio` até `final` quando o elemento aparece na tela, e
 * recomeça toda vez que ele sai e volta a aparecer.
 *
 * O primeiro valor é o `final`: o HTML gerado no servidor já leva o número
 * certo para o Google. Quem prefere menos movimento vê sempre o valor final.
 */
export function useCountUp<T extends Element>(final: number, { inicio = 1, duracao = 1600 }: Opcoes = {}) {
  const ref = useRef<T>(null);
  const [valor, setValor] = useState(final);

  useEffect(() => {
    const elemento = ref.current;
    if (!elemento) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let quadro = 0;
    let contou = false;

    const contar = () => {
      cancelAnimationFrame(quadro);
      const comeco = performance.now();
      const passo = (agora: number) => {
        const progresso = Math.min(1, (agora - comeco) / duracao);
        // Desacelera no fim (ease-out), como um contador de verdade
        const suavizado = 1 - Math.pow(1 - progresso, 3);
        setValor(Math.round(inicio + (final - inicio) * suavizado));
        if (progresso < 1) quadro = requestAnimationFrame(passo);
      };
      quadro = requestAnimationFrame(passo);
    };

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.intersectionRatio >= 0.6 && !contou) {
          // Apareceu bem na tela: conta
          contou = true;
          contar();
        } else if (!entrada.isIntersecting) {
          // Saiu totalmente da tela: volta ao início para contar de novo na próxima vez
          contou = false;
          cancelAnimationFrame(quadro);
          setValor(inicio);
        }
      },
      { threshold: [0, 0.6] },
    );

    observador.observe(elemento);
    return () => {
      observador.disconnect();
      cancelAnimationFrame(quadro);
    };
  }, [final, inicio, duracao]);

  return [ref, valor] as const;
}
