/**
 * O site está em uma pré-visualização (deploy de teste), e não no endereço oficial?
 * Na Netlify, CONTEXT vale "production" só no site oficial; as prévias de Pull
 * Request e de outras branches não devem aparecer no Google.
 */
export const ehPreview = Boolean(process.env.CONTEXT) && process.env.CONTEXT !== "production";

/**
 * Configuração central do site: dados da profissional, contato e SEO.
 * Tudo o que aparece em mais de um lugar (metadados, dados estruturados,
 * rodapé, botões) vem daqui, para nunca ficar desencontrado.
 */

/** Endereço oficial do site, sem barra no final. Veja o .env.example. */
function resolverUrlDoSite(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  // Na Netlify, sem essa variável, usa o endereço principal do site (o domínio
  // próprio, se houver, ou o .netlify.app). A Netlify preenche URL no build.
  if (process.env.URL && process.env.NETLIFY) return process.env.URL.replace(/\/$/, "");
  return "http://localhost:3000";
}

export const site = {
  url: resolverUrlDoSite(),
  nome: "Francisca Benevides",
  nomeCompleto: "Francisca G. Benevides Lopes de Oliveira",
  profissao: "Psicóloga clínica",
  abordagem: "Terapia Cognitivo-Comportamental (TCC)",
  crp: "CRP 06/166808",
  idioma: "pt-BR",
  locale: "pt_BR",

  titulo: "Francisca Benevides | Psicóloga online em TCC para adultos",
  descricao:
    "Psicóloga online em Terapia Cognitivo-Comportamental (TCC). Atendo adultos com ansiedade, depressão e TDAH, e faço laudo para cirurgia bariátrica.",
  palavrasChave: [
    "psicóloga",
    "psicóloga online",
    "terapia online",
    "psicóloga TCC",
    "terapia cognitivo-comportamental",
    "psicóloga para ansiedade",
    "psicóloga para depressão",
    "TDAH em adultos",
    "laudo psicológico para cirurgia bariátrica",
    "avaliação psicológica bariátrica",
    "terapia para adultos",
  ],

  contato: {
    telefone: "(11) 94392-0382",
    telefoneInternacional: "+55 11 94392-0382",
    whatsapp: "5511943920382",
    email: "psicofranbenevides@gmail.com",
  },

  perfis: {
    zenklub: "https://zenklub.com.br/psicologos/francisca-benevides/",
  },

  zenklub: {
    atendimentos: 625,
    avaliacoes: 38,
    nota: "5,0",
    notaNumero: 5,
  },

  /** Vídeo de apresentação (YouTube, canal da Zenklub) */
  video: {
    id: "yNVeGTfwEZE",
    titulo: "Psicóloga Francisca Benevides | Zenklub",
    descricao:
      "Francisca Benevides se apresenta: psicóloga que atende adultos com a Terapia Cognitivo-Comportamental.",
    // Dados do YouTube, usados na marcação de vídeo para o Google
    publicadoEm: "2025-10-24T15:10:45-07:00",
    duracao: "PT54S",
  },

  cores: {
    lilas: "#b9a0ff",
    papel: "#fcfbff",
    tinta: "#231a3a",
  },
} as const;
