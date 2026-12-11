"use client";

import { useState } from "react";
import { EmailIcon, WhatsappIcon } from "@/components/ui/Icons";
import { site } from "@/config/site";
import { ASSUNTOS, MENSAGEM_PADRAO } from "@/content/mensagens";
import { linkWhatsapp } from "@/lib/whatsapp";

/**
 * "Monte sua primeira mensagem": a pessoa escolhe um assunto e os links de
 * WhatsApp e e-mail já abrem com a mensagem escrita. Sem escolha, vale a
 * mensagem padrão (é o que vai no HTML do servidor).
 */
export function ContactMessage() {
  const [escolhido, setEscolhido] = useState<string | null>(null);
  const assunto = ASSUNTOS.find((a) => a.id === escolhido);
  const mensagem = assunto?.mensagem ?? MENSAGEM_PADRAO;

  const canais = [
    {
      href: linkWhatsapp(mensagem),
      rotulo: "WhatsApp",
      valor: site.contato.telefone,
      Icone: WhatsappIcon,
      externo: true,
    },
    {
      href: `mailto:${site.contato.email}?subject=${encodeURIComponent("Primeira consulta")}&body=${encodeURIComponent(mensagem)}`,
      rotulo: "E-mail",
      valor: site.contato.email,
      Icone: EmailIcon,
      externo: false,
    },
  ];

  const todas = [MENSAGEM_PADRAO, ...ASSUNTOS.map((a) => a.mensagem)];

  return (
    <div className="self-end px-6 pt-2 pb-8 md:pt-4 md:pr-[clamp(1.5rem,4vw,3.5rem)] md:pb-[clamp(2rem,4vw,3rem)] md:pl-0">
      <fieldset>
        <legend className="mb-3 font-display text-t3 leading-snug text-tinta">Sobre o que você quer conversar?</legend>
        <div className="flex flex-wrap gap-2">
          {ASSUNTOS.map(({ id, rotulo }) => {
            const ativo = id === escolhido;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={ativo}
                onClick={() => setEscolhido(ativo ? null : id)}
                className={`rounded-full border px-4 py-2 font-sans text-[0.95rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ameixa ${
                  ativo
                    ? "border-ameixa bg-ameixa text-papel"
                    : "border-linha bg-papel text-tinta hover:border-ameixa hover:text-ameixa"
                }`}
              >
                {rotulo}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Prévia da mensagem, como um balão de conversa. Todas as mensagens ficam
          empilhadas (invisíveis) para o balão não mudar de altura ao trocar. */}
      <figure className="mt-5 mb-2">
        <figcaption className="mb-2 text-[0.9rem] text-pedra">Sua mensagem vai assim:</figcaption>
        <div className="grid rounded-2xl rounded-bl-sm bg-papel px-4 py-3 text-tinta shadow-[0_1px_0_var(--color-linha)]">
          {todas.map((texto) => (
            <span key={texto} aria-hidden="true" className="invisible col-start-1 row-start-1">
              {texto}
            </span>
          ))}
          <p
            key={mensagem}
            aria-live="polite"
            className="col-start-1 row-start-1 motion-safe:animate-surgir"
          >
            {mensagem}
          </p>
        </div>
      </figure>

      <ul>
        {canais.map(({ href, rotulo, valor, Icone, externo }) => (
          <li key={rotulo} className="border-b border-linha py-5">
            <a
              href={href}
              {...(externo ? { target: "_blank", rel: "noopener" } : {})}
              className="group flex items-center gap-[0.7rem] font-sans text-[clamp(0.9rem,4.1vw,1.125rem)] font-medium break-words text-tinta no-underline hover:text-ameixa md:gap-[0.85rem] md:text-t3"
            >
              <Icone className="size-9 flex-none rounded-full bg-papel p-[0.55rem] text-ameixa transition group-hover:bg-lilas group-hover:text-tinta md:size-10" />
              <span className="sr-only">{rotulo}: </span>
              {valor}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
