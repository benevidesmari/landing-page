export type LinkNavegacao = {
  href: string;
  rotulo: string;
};

/** Âncoras das seções da página inicial, usadas no menu e no rodapé. */
export const SECOES: LinkNavegacao[] = [
  { href: "/#sobre", rotulo: "Quem sou" },
  { href: "/#tcc", rotulo: "A abordagem" },
  { href: "/#atendimentos", rotulo: "Atendimentos" },
  { href: "/#avaliacoes", rotulo: "Avaliações" },
  { href: "/#formacao", rotulo: "Formação" },
];

export const LINKS_INSTITUCIONAIS: LinkNavegacao[] = [
  {
    href: "https://site.cfp.org.br/wp-content/uploads/2012/07/codigo-de-etica-psicologia.pdf",
    rotulo: "Código de Ética",
  },
  { href: "https://www.crpsp.org/", rotulo: "CRP SP" },
];
