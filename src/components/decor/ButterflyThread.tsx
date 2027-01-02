"use client";

import { useEffect, useRef, useState } from "react";

/*
  Linha fina que percorre a margem direita da página e vai se desenhando
  conforme a pessoa rola, terminando na borboleta do contato.

  - Só aparece quando sobra margem livre à direita do conteúdo (telas largas).
  - O caminho é calculado a partir da posição real das seções e refeito
    quando a página muda de tamanho.
  - Para quem prefere menos movimento, a linha aparece inteira, parada.
  - É só decoração: fica escondida dos leitores de tela.
*/

/** Margem livre mínima, em px, à direita do conteúdo para mostrar a linha. */
const MARGEM_MINIMA = 80;
/** Distância vertical entre uma ondulação e a próxima, em px. */
const ONDULACAO = 340;
/** Altura da tela (de 0 a 1) onde fica a "ponta da caneta" enquanto se rola. */
const ALTURA_DA_PONTA = 0.7;

type Ponto = [number, number];
type Desenho = { d: string; largura: number; altura: number };
type Tabela = { ys: number[]; comprimentos: number[]; total: number };

/** Liga os pontos com curvas suaves (Catmull-Rom convertido em Bézier). */
function curvaSuave(pontos: Ponto[]): string {
  let d = `M ${pontos[0][0]} ${pontos[0][1]}`;
  for (let i = 0; i < pontos.length - 1; i++) {
    const p0 = pontos[i - 1] ?? pontos[i];
    const p1 = pontos[i];
    const p2 = pontos[i + 1];
    const p3 = pontos[i + 2] ?? p2;
    const c1: Ponto = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Ponto = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

export function ButterflyThread() {
  const caminhoRef = useRef<SVGPathElement>(null);
  const pontaRef = useRef<SVGCircleElement>(null);
  const tabela = useRef<Tabela | null>(null);
  const [desenho, setDesenho] = useState<Desenho | null>(null);

  // 1) Calcula o caminho a partir da posição das seções
  useEffect(() => {
    const main = document.getElementById("conteudo");
    if (!main) return;

    const calcular = () => {
      const sobre = document.getElementById("sobre");
      const borboleta = document.querySelector("[data-borboleta]");
      if (!sobre || !borboleta) return setDesenho(null);

      const caixaMain = main.getBoundingClientRect();
      const caixaSobre = sobre.getBoundingClientRect();
      const fimDoConteudo =
        caixaSobre.right - parseFloat(getComputedStyle(sobre).paddingRight) - caixaMain.left;
      const largura = caixaMain.width;
      const margemLivre = largura - fimDoConteudo;
      if (margemLivre < MARGEM_MINIMA) return setDesenho(null);

      const x = fimDoConteudo + margemLivre / 2;
      const amplitude = Math.min(28, margemLivre / 4);
      const inicio = caixaSobre.top - caixaMain.top + 24;
      const caixaBorboleta = borboleta.getBoundingClientRect();
      const fim: Ponto = [
        // Chega por cima, na ponta da asa direita
        caixaBorboleta.left + caixaBorboleta.width * 0.8 - caixaMain.left,
        caixaBorboleta.top + caixaBorboleta.height * 0.2 - caixaMain.top,
      ];
      const ultimaOnda = fim[1] - 220;

      const pontos: Ponto[] = [[x, inicio]];
      for (let y = inicio + ONDULACAO, i = 0; y < ultimaOnda; y += ONDULACAO, i++) {
        pontos.push([x + (i % 2 === 0 ? amplitude : -amplitude), y]);
      }
      pontos.push([x, ultimaOnda], fim);

      setDesenho({ d: curvaSuave(pontos), largura, altura: caixaMain.height });
    };

    // Refaz o caminho sempre que a página muda de tamanho (inclusive na primeira vez)
    const observador = new ResizeObserver(() => requestAnimationFrame(calcular));
    observador.observe(main);
    return () => observador.disconnect();
  }, []);

  // 2) Desenha a linha até a altura correspondente à rolagem
  useEffect(() => {
    const caminho = caminhoRef.current;
    const ponta = pontaRef.current;
    const main = document.getElementById("conteudo");
    if (!desenho || !caminho || !ponta || !main) return;

    // Tabela "altura na página → comprimento da linha", para achar rápido até onde desenhar
    const total = caminho.getTotalLength();
    const amostras = 400;
    const ys: number[] = [];
    const comprimentos: number[] = [];
    let maiorY = -Infinity;
    for (let i = 0; i <= amostras; i++) {
      const l = (total * i) / amostras;
      maiorY = Math.max(maiorY, caminho.getPointAtLength(l).y);
      ys.push(maiorY);
      comprimentos.push(l);
    }
    tabela.current = { ys, comprimentos, total };
    caminho.style.strokeDasharray = `${total}`;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      caminho.style.strokeDashoffset = "0";
      return;
    }

    let quadro = 0;
    const atualizar = () => {
      const t = tabela.current;
      if (!t) return;
      const alvo = window.innerHeight * ALTURA_DA_PONTA - main.getBoundingClientRect().top;

      let comprimento: number;
      if (alvo <= t.ys[0]) comprimento = 0;
      else if (alvo >= t.ys[t.ys.length - 1]) comprimento = t.total;
      else {
        let baixo = 0;
        let alto = t.ys.length - 1;
        while (alto - baixo > 1) {
          const meio = (baixo + alto) >> 1;
          if (t.ys[meio] < alvo) baixo = meio;
          else alto = meio;
        }
        const fracao = (alvo - t.ys[baixo]) / (t.ys[alto] - t.ys[baixo] || 1);
        comprimento = t.comprimentos[baixo] + (t.comprimentos[alto] - t.comprimentos[baixo]) * fracao;
      }

      caminho.style.strokeDashoffset = `${t.total - comprimento}`;
      const desenhando = comprimento > 0 && comprimento < t.total;
      ponta.style.opacity = desenhando ? "1" : "0";
      if (desenhando) {
        const p = caminho.getPointAtLength(comprimento);
        ponta.setAttribute("cx", `${p.x}`);
        ponta.setAttribute("cy", `${p.y}`);
      }
    };

    const aoRolar = () => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(atualizar);
    };
    atualizar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRolar);
    };
  }, [desenho]);

  if (!desenho) return null;

  return (
    <svg
      aria-hidden="true"
      width={desenho.largura}
      height={desenho.altura}
      viewBox={`0 0 ${desenho.largura} ${desenho.altura}`}
      className="pointer-events-none absolute top-0 left-0 z-10 overflow-visible"
    >
      <path
        ref={caminhoRef}
        d={desenho.d}
        fill="none"
        stroke="var(--color-ameixa)"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle ref={pontaRef} r="3.5" fill="var(--color-ameixa)" opacity="0" />
    </svg>
  );
}
