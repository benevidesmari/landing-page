type ButterflyProps = {
  className?: string;
};

/**
 * Borboleta em traço fino, no estilo da linha que percorre a página.
 * As asas batem de vez em quando (animate-asas) e o corpo flutua (animate-flutuar),
 * só para quem não desativou as animações.
 */
export function Butterfly({ className = "" }: ButterflyProps) {
  const asa = "fill-lilas/45 stroke-ameixa";

  return (
    <svg
      viewBox="0 0 48 40"
      aria-hidden="true"
      className={`overflow-visible motion-safe:animate-flutuar ${className}`}
      fill="none"
      strokeWidth="1.4"
      strokeLinejoin="round"
    >
      {/* Asas da esquerda: dobram em direção ao corpo */}
      <g className="origin-right [transform-box:fill-box] motion-safe:animate-asas">
        <path className={asa} d="M23 18 C 18 6, 6 2, 3 8 C 0 14, 10 20, 23 20 Z" />
        <path className={asa} d="M23 21 C 15 22, 7 28, 10 34 C 13 38, 20 31, 23 23 Z" />
      </g>
      {/* Asas da direita */}
      <g className="origin-left [transform-box:fill-box] motion-safe:animate-asas">
        <path className={asa} d="M25 18 C 30 6, 42 2, 45 8 C 48 14, 38 20, 25 20 Z" />
        <path className={asa} d="M25 21 C 33 22, 41 28, 38 34 C 35 38, 28 31, 25 23 Z" />
      </g>
      {/* Corpo e antenas */}
      <path className="stroke-ameixa" strokeLinecap="round" d="M24 14 L24 30" strokeWidth="1.8" />
      <path className="stroke-ameixa" strokeLinecap="round" d="M24 14 C 23 10, 21 8, 19 7 M24 14 C 25 10, 27 8, 29 7" />
    </svg>
  );
}
