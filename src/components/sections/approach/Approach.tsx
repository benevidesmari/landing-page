import { ThoughtCycle } from "@/components/sections/approach/ThoughtCycle";
import { ThoughtReframe } from "@/components/sections/approach/ThoughtReframe";
import { RevealList } from "@/components/ui/RevealList";
import { ETAPAS } from "@/content/abordagem";

/** Intervalo entre uma etapa e a próxima na animação de entrada, em ms. */
const INTERVALO = 400;

/*
  Animação de entrada (quando a lista aparece na tela), etapa por etapa:
  o círculo surge, o texto sobe e a linha se desenha até a próxima etapa.
  Os estados vêm do RevealList pelo atributo data-estado:
  group-data-[estado=oculto]:… é como cada peça fica antes de aparecer.
*/
const OCULTO_CIRCULO = "group-data-[estado=oculto]:scale-50 group-data-[estado=oculto]:opacity-0";
const OCULTO_TEXTO = "group-data-[estado=oculto]:translate-y-3 group-data-[estado=oculto]:opacity-0";

// A transição só vale na entrada: ao sair da tela, tudo se esconde na hora,
// pronto para animar de novo mesmo se a pessoa voltar rápido
// O atraso de cada peça vem da variável --atraso e também só vale na entrada.
const ENTRADA =
  "group-data-[estado=visivel]:transition group-data-[estado=visivel]:duration-500 group-data-[estado=visivel]:ease-out group-data-[estado=visivel]:delay-(--atraso)";
const ENTRADA_LINHA =
  "group-data-[estado=visivel]:transition-[scale] group-data-[estado=visivel]:duration-500 group-data-[estado=visivel]:ease-out group-data-[estado=visivel]:delay-(--atraso)";

/** Define o atraso de uma peça na animação de entrada. */
const comAtraso = (ms: number) => ({ "--atraso": `${ms}ms` }) as React.CSSProperties;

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

        <ThoughtCycle />

        <ThoughtReframe />

        <RevealList className="mt-[clamp(3rem,7vw,5rem)] grid gap-y-10 md:grid-cols-2 md:gap-y-14 lg:grid-cols-4">
          {ETAPAS.map((etapa, i) => {
            const atraso = i * INTERVALO;
            const ultima = i === ETAPAS.length - 1;

            return (
              <li key={etapa.titulo} className="relative pl-16 md:px-4 md:text-center">
                {/* Número da etapa */}
                <span
                  aria-hidden="true"
                  style={comAtraso(atraso)}
                  className={`absolute top-0 left-0 z-10 grid size-11 place-items-center rounded-full border border-lilas bg-papel font-display text-t3 md:relative md:mx-auto md:mb-6 ${ENTRADA} ${OCULTO_CIRCULO}`}
                >
                  {i + 1}
                </span>

                {!ultima && (
                  <>
                    {/* Linha vertical até a próxima etapa (celular) */}
                    <span
                      aria-hidden="true"
                      style={comAtraso(atraso + 250)}
                      className={`absolute top-12 -bottom-9 left-[1.34rem] w-px origin-top bg-lilas group-data-[estado=oculto]:scale-y-0 md:hidden ${ENTRADA_LINHA}`}
                    />
                    {/* Linha horizontal até a próxima etapa (tablet: só dentro de cada par; computador: todas) */}
                    <span
                      aria-hidden="true"
                      style={comAtraso(atraso + 250)}
                      className={`absolute top-[1.375rem] left-[calc(50%+1.375rem)] hidden h-px w-[calc(100%-2.75rem)] origin-left bg-lilas group-data-[estado=oculto]:scale-x-0 ${ENTRADA_LINHA} ${i % 2 === 0 ? "md:block" : "lg:block"}`}
                    />
                  </>
                )}

                {/* Título e texto */}
                <div
                  style={comAtraso(atraso + 150)}
                  className={`${ENTRADA} ${OCULTO_TEXTO}`}
                >
                  <h3 className="mb-2.5">{etapa.titulo}</h3>
                  <p className="text-t1 text-pedra md:mx-auto">{etapa.descricao}</p>
                </div>
              </li>
            );
          })}
        </RevealList>
      </div>
    </section>
  );
}
