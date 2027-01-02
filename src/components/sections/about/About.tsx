import Image from "next/image";
import fotoSobre from "@/assets/images/francisca-sobre.jpg";
import { AnimatedRating } from "@/components/ui/AnimatedRating";
import { CountUp } from "@/components/ui/CountUp";
import { VideoPresentation } from "@/components/sections/about/VideoPresentation";
import { site } from "@/config/site";

const FATOS = [
  {
    rotulo: "Atendimentos pela Zenklub",
    valor: <CountUp valor={site.zenklub.atendimentos} />,
  },
  {
    rotulo: "Nota dos pacientes na Zenklub",
    valor: <AnimatedRating nota={site.zenklub.notaNumero} />,
  },
  { rotulo: "Registro profissional", valor: site.crp, menor: true },
];

export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="mx-auto grid max-w-site items-start gap-[clamp(2.5rem,6vw,6rem)] px-gutter py-secao md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div className="max-w-88 md:sticky md:top-28 md:max-w-none">
        <Image
          src={fotoSobre}
          alt="Francisca Benevides sorrindo em seu consultório, em frente a uma estante de livros"
          sizes="(min-width: 1152px) 440px, (min-width: 761px) 38vw, 22rem"
          placeholder="blur"
          className="aspect-[4/5] h-auto w-full rounded-t-[12rem] rounded-b-2xl object-cover object-[50%_20%]"
        />
      </div>

      <div>
        <h2 id="sobre-titulo" className="mb-7 text-sobre md:whitespace-nowrap">
          Olá, sou Francisca Benevides
        </h2>
        <p className="font-display text-t3 leading-normal">
          Sou psicóloga clínica e atendo adultos online com a Terapia Cognitivo-Comportamental.
          Meu compromisso é oferecer um espaço seguro e respeitoso para quem busca equilíbrio emocional
          e autoconhecimento.
        </p>
        <p>
          Nas sessões, a escuta vem antes de qualquer técnica. É a partir dela que entendemos juntos
          o que está pesando e construímos um plano com objetivos claros e estratégias que você leva
          para o dia a dia. Sem julgamentos, no seu ritmo.
        </p>
        <p>
          Desde 2022 sou psicóloga parceira do Instituto Amare de Psicologia, onde atuo no
          atendimento clínico, no plantão psicológico e na avaliação psicológica para cirurgia
          bariátrica.
        </p>

        {/* Vídeo de apresentação: só carrega o player quando a pessoa clica */}
        <VideoPresentation />

        <dl className="mt-2 grid border-t border-linha md:grid-cols-3">
          {FATOS.map((fato, i) => (
            <div
              key={fato.rotulo}
              className={`border-b border-linha py-[1.1rem] md:border-b-0 md:pt-6 md:pr-5 md:pb-0 ${i > 0 ? "md:border-l md:pl-5" : ""}`}
            >
              <dt className="mb-1 text-t0 leading-snug text-pedra md:mb-0">{fato.rotulo}</dt>
              <dd
                className={`inline font-display font-light leading-tight md:mt-2 md:block ${fato.menor ? "text-t3 md:pt-1.5" : "text-t4"}`}
              >
                {fato.valor}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
