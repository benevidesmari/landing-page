import Image from "next/image";
import fotoContato from "@/assets/images/francisca-contato.jpg";
import { ArrivingButterfly } from "@/components/decor/ArrivingButterfly";
import { ContactMessage } from "@/components/sections/contact/ContactMessage";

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

        {/* Assuntos que já escrevem a primeira mensagem + canais de contato */}
        <ContactMessage />
      </section>
    </div>
  );
}
