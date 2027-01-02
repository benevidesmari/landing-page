"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import logoLilas from "@/assets/brand/logo-lilas.svg";
import { SECOES } from "@/content/navegacao";
import { linkWhatsapp } from "@/lib/whatsapp";

export function Header() {
  const [aberto, setAberto] = useState(false);

  // Fecha o menu com a tecla Esc
  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  const fechar = () => setAberto(false);

  return (
    <header className="sticky top-0 z-50 border-b border-linha bg-papel/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-site items-center justify-between gap-8 px-gutter py-3.5">
        <a
          href="/#inicio"
          aria-label="Francisca Benevides, página inicial"
          className="flex items-center gap-3 text-tinta no-underline"
        >
          <Image src={logoLilas} alt="" width={44} height={35} loading="eager" unoptimized />
          <span className="font-display text-t3">Francisca Benevides</span>
        </a>

        <button
          type="button"
          aria-expanded={aberto}
          aria-controls="menu"
          onClick={() => setAberto((v) => !v)}
          className="relative size-11 cursor-pointer lg:hidden"
        >
          <span className="sr-only">{aberto ? "Fechar menu" : "Abrir menu"}</span>
          <span
            aria-hidden="true"
            className={`absolute top-[14px] left-2.5 h-0.5 w-[22px] bg-tinta transition-transform ${aberto ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            aria-hidden="true"
            className={`absolute top-[21px] left-2.5 h-0.5 w-[22px] bg-tinta transition-opacity ${aberto ? "opacity-0" : ""}`}
          />
          <span
            aria-hidden="true"
            className={`absolute top-[28px] left-2.5 h-0.5 w-[22px] bg-tinta transition-transform ${aberto ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>

        <nav
          id="menu"
          aria-label="Seções do site"
          className={`${aberto ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-linha bg-papel px-gutter pt-2 pb-6 lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {SECOES.map((secao) => (
            <a
              key={secao.href}
              href={secao.href}
              onClick={fechar}
              className="border-b border-linha py-3.5 text-t2 text-tinta no-underline hover:text-ameixa lg:border-0 lg:py-0 lg:text-t1"
            >
              {secao.rotulo}
            </a>
          ))}
          <a
            href={linkWhatsapp()}
            target="_blank"
            rel="noopener"
            onClick={fechar}
            className="btn btn-tinta mt-5 px-5 py-3 lg:mt-0"
          >
            Agendar consulta
          </a>
        </nav>
      </div>
    </header>
  );
}
