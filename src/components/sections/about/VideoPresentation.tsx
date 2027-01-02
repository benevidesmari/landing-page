"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/config/site";

/**
 * Vídeo de apresentação com "capa leve": até a pessoa clicar, só a imagem do
 * vídeo é carregada. O player do YouTube (versão sem cookies) entra no clique.
 * Sem JavaScript, a capa é um link comum para o vídeo no YouTube.
 */
export function VideoPresentation() {
  const [tocando, setTocando] = useState(false);
  const { id, titulo } = site.video;

  return (
    <figure className="my-10">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-tinta">
        {tocando ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={titulo}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <a
            href={`https://www.youtube.com/watch?v=${id}`}
            onClick={(evento) => {
              evento.preventDefault();
              setTocando(true);
            }}
            className="group absolute inset-0 grid place-items-center focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-lilas"
          >
            <Image
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              fill
              sizes="(min-width: 1152px) 620px, (min-width: 761px) 55vw, 100vw"
              className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
            />
            <span className="absolute inset-0 bg-tinta/25 transition-colors group-hover:bg-tinta/10" />
            <span className="relative grid size-18 place-items-center rounded-full bg-lilas shadow-[0_8px_30px_rgb(35_26_58/0.35)] transition-transform group-hover:scale-110 motion-reduce:transition-none md:size-20">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-1 size-7 fill-tinta md:size-8">
                <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
              </svg>
            </span>
            <span className="sr-only">Assistir ao vídeo de apresentação da Francisca</span>
          </a>
        )}
      </div>
      <figcaption className="mt-3 text-t0 text-pedra">
        Uma apresentação rápida, gravada para a Zenklub.
      </figcaption>
    </figure>
  );
}
