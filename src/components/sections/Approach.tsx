import { ETAPAS } from "@/content/abordagem";

/** Linha que liga o número de uma etapa à próxima, conforme quantas cabem por linha. */
function classeDaLinha(indice: number): string {
  if (indice === ETAPAS.length - 1) return "hidden";
  // Tablet: 2 por linha, então só liga a 1ª à 2ª e a 3ª à 4ª
  return indice % 2 === 0 ? "hidden md:block" : "hidden lg:block";
}

export function Approach() {
  return (
    <section id="tcc" aria-labelledby="tcc-titulo" className="bg-nevoa py-secao">
      <div className="mx-auto max-w-site px-gutter">
        <div className="grid gap-[clamp(2rem,6vw,6rem)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <h2 id="tcc-titulo" className="max-w-[14ch]">
            O que é a Terapia Cognitivo-Comportamental
          </h2>
          <div>
            <p>
              A TCC parte de uma ideia simples: a forma como interpretamos o que acontece influencia
              o que sentimos e como agimos. Quando esses pensamentos ficam rígidos ou distorcidos,
              como “vai dar tudo errado” ou “eu não dou conta”, eles alimentam a ansiedade, a
              tristeza e comportamentos que nos afastam do que importa.
            </p>
            <p>
              É uma abordagem com ampla base científica, estruturada e colaborativa. Você não fica só
              falando: aprende a reconhecer esses padrões e pratica novas formas de responder a eles.
            </p>
          </div>
        </div>

        <ol className="mt-[clamp(3rem,7vw,5rem)] grid gap-y-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
          {ETAPAS.map((etapa, i) => (
            <li key={etapa.titulo} className="relative pl-16 md:pr-6 md:pl-0">
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 z-10 grid size-11 place-items-center rounded-full border border-lilas bg-papel font-display text-t3 md:relative md:mb-6"
              >
                {i + 1}
              </span>
              <span
                aria-hidden="true"
                className={`absolute top-[1.375rem] right-0 left-11 h-px bg-lilas ${classeDaLinha(i)}`}
              />
              <h3 className="mb-2.5">{etapa.titulo}</h3>
              <p className="text-t1 text-pedra">{etapa.descricao}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
