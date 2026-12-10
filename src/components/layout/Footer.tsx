import Image from "next/image";
import logoLilas from "@/assets/brand/logo-lilas.svg";
import { site } from "@/config/site";
import { LINKS_INSTITUCIONAIS, SECOES } from "@/content/navegacao";

export function Footer() {
  const secoes = SECOES.filter((s) => s.href !== "/#avaliacoes");

  return (
    <footer className="bg-tinta text-t0 text-[#cfc7e6]">
      <div className="mx-auto grid max-w-site gap-10 px-gutter pt-14 pb-10 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex items-center gap-4">
          <Image src={logoLilas} alt="" width={64} height={51} unoptimized />
          <p className="m-0 leading-normal">
            <strong className="font-medium text-papel">{site.nome}</strong>
            <br />
            {site.profissao} · {site.crp}
          </p>
        </div>

        <nav
          aria-label="Links do rodapé"
          className="flex flex-wrap gap-x-6 gap-y-3 self-center md:justify-end"
        >
          {secoes.map((link) => (
            <a key={link.href} href={link.href} className="text-[#cfc7e6] no-underline hover:text-lilas">
              {link.rotulo}
            </a>
          ))}
          {LINKS_INSTITUCIONAIS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener"
              className="text-[#cfc7e6] no-underline hover:text-lilas"
            >
              {link.rotulo}
            </a>
          ))}
        </nav>

        <p className="col-span-full m-0 max-w-none border-t border-[#cfc7e6]/20 pt-8">
          Este site não oferece atendimento de urgência. Em caso de crise, ligue para o CVV (188) ou
          para o SAMU (192).
        </p>
        <p className="col-span-full m-0 text-[#9c93b8]">
          © {new Date().getFullYear()} {site.nome}
        </p>
      </div>
    </footer>
  );
}
