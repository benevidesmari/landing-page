import { getImageProps } from "next/image";
import banner from "@/assets/images/banner.jpg";
import bannerMobile from "@/assets/images/banner-mobile.jpg";
import { site } from "@/config/site";
import { linkWhatsapp } from "@/lib/whatsapp";

/*
  Computador (a partir de 961px): mostra a arte completa do banner, com áreas
  clicáveis transparentes em cima dos botões desenhados (posições em % da arte 1720x914).

  Celular e tablet: mostra o recorte da foto, com o título e os botões em HTML embaixo.
  No computador esse texto continua no HTML, só escondido da tela, então o Google
  e os leitores de tela leem o título normalmente.

  As duas imagens ficam num único <picture>: o navegador baixa só a do tamanho
  de tela certo, e ela é carregada com prioridade por ser o maior elemento visível.
*/
export function Hero() {
  const comum = {
    alt: "Francisca Benevides sorrindo em seu consultório",
    sizes: "100vw",
    loading: "eager" as const,
    fetchPriority: "high" as const,
  };
  const {
    props: { srcSet: srcSetComputador },
  } = getImageProps({ ...comum, src: banner });
  const {
    props: { srcSet: srcSetCelular, ...imagem },
  } = getImageProps({ ...comum, src: bannerMobile });

  return (
    <section id="inicio" className="relative bg-nevoa">
      <div className="relative">
        <picture>
          <source
            media="(min-width: 961px)"
            srcSet={srcSetComputador}
            width={banner.width}
            height={banner.height}
          />
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- art direction com getImageProps; o alt vem em "imagem" */}
          <img
            {...imagem}
            srcSet={srcSetCelular}
            className="block h-[clamp(22rem,80vw,34rem)] w-full object-cover object-[55%_30%] lg:aspect-[1720/914] lg:h-auto lg:object-fill"
          />
        </picture>

        <a
          href={linkWhatsapp()}
          target="_blank"
          rel="noopener"
          className="absolute top-[76.48%] left-[47.67%] hidden h-[7%] w-[20.76%] rounded-full transition hover:bg-white/12 hover:shadow-[0_8px_24px_-8px_rgba(35,26,58,0.6)] focus-visible:outline-3 focus-visible:outline-offset-4 lg:block"
        >
          <span className="sr-only">Agendar pelo WhatsApp</span>
        </a>
        <a
          href="#tcc"
          className="absolute top-[77.9%] left-[70.23%] hidden h-[4.38%] w-[15.7%] rounded-lg transition hover:bg-ameixa/8 focus-visible:outline-3 focus-visible:outline-offset-4 lg:block"
        >
          <span className="sr-only">Como a terapia funciona</span>
        </a>
      </div>

      <div className="px-gutter pt-10 pb-12 lg:sr-only">
        <p className="mb-5 text-t1 font-medium">
          {site.nome} · {site.profissao} · {site.crp}
        </p>
        <h1 className="text-banner">Cuidar da mente é um ato de coragem.</h1>
        <p className="mt-6 mb-9 max-w-[30ch] text-t3 leading-normal">
          Terapia Cognitivo-Comportamental para adultos que querem entender o que sentem, sair dos
          ciclos de ansiedade e construir uma rotina emocional mais leve.
        </p>
        <div className="flex flex-wrap items-center gap-6 lg:hidden">
          <a href={linkWhatsapp()} target="_blank" rel="noopener" className="btn btn-tinta">
            Agendar pelo WhatsApp
          </a>
          <a href="#tcc" className="link-sublinhado decoration-ameixa">
            Como a terapia funciona
          </a>
        </div>
      </div>
    </section>
  );
}
