import Image from "next/image";
import fotoContato from "@/assets/images/francisca-contato.jpg";
import { ArrivingButterfly } from "@/components/ui/ArrivingButterfly";
import { EmailIcon, WhatsappIcon } from "@/components/ui/Icons";
import { site } from "@/config/site";
import { linkWhatsapp } from "@/lib/whatsapp";

const CANAIS = [
  {
    href: linkWhatsapp(),
    rotulo: "WhatsApp",
    valor: site.contato.telefone,
    Icone: WhatsappIcon,
    externo: true,
  },
  {
    href: `mailto:${site.contato.email}`,
    rotulo: "E-mail",
    valor: site.contato.email,
    Icone: EmailIcon,
    externo: false,
  },
];

export function Contact() {
  return (
    <div className="mx-auto my-secao max-w-site px-gutter">
      <section
        id="contato"
        aria-labelledby="contato-titulo"
        className="grid overflow-hidden rounded-3xl bg-nevoa md:grid-cols-2 md:grid-rows-[auto_1fr] md:gap-x-[clamp(2.5rem,5vw,4.5rem)] md:rounded-[2rem]"
      >
        <Image
          src={fotoContato}
          alt="Francisca Benevides sorrindo em frente à sua estante de livros de psicologia"
          sizes="(min-width: 1152px) 540px, (min-width: 761px) 50vw, 100vw"
          placeholder="blur"
          className="aspect-[4/3] h-auto w-full object-cover object-[50%_22%] md:row-span-2 md:aspect-auto md:h-full md:min-h-[26rem] md:object-[50%_35%]"
        />

        <div className="relative px-6 pt-8 md:pt-[clamp(2.5rem,5vw,4rem)] md:pr-[clamp(1.5rem,4vw,3.5rem)] md:pl-0">
          {/* Borboleta que chega voando: ponto final da linha que percorre a página */}
          <ArrivingButterfly className="absolute top-5 right-5 w-12 md:top-6 md:right-6 md:w-16" />
          <h2 id="contato-titulo" className="mb-5 text-t6">
            Vamos conversar?
          </h2>
          <p className="text-pedra">
            O primeiro passo pode ser só uma mensagem. Me conte um pouco do que você está buscando e
            eu respondo com os horários disponíveis.
          </p>
        </div>

        <ul className="self-end px-6 pt-2 pb-8 md:pt-4 md:pr-[clamp(1.5rem,4vw,3.5rem)] md:pb-[clamp(2rem,4vw,3rem)] md:pl-0">
          {CANAIS.map(({ href, rotulo, valor, Icone, externo }) => (
            <li key={rotulo} className="border-b border-linha py-5">
              <a
                href={href}
                {...(externo ? { target: "_blank", rel: "noopener" } : {})}
                className="group flex items-center gap-[0.7rem] font-sans text-[clamp(0.9rem,4.1vw,1.125rem)] font-medium break-words text-tinta no-underline hover:text-ameixa md:gap-[0.85rem] md:text-t3"
              >
                <Icone className="size-9 flex-none rounded-full bg-nevoa p-[0.55rem] text-ameixa transition group-hover:bg-lilas group-hover:text-tinta md:size-10" />
                <span className="sr-only">{rotulo}: </span>
                {valor}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
