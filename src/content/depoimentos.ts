export type Depoimento = {
  /** Texto exatamente como o paciente escreveu. */
  texto: string;
  /** Inicial ou nome, como preferir expor. */
  autor: string;
  /** Data no formato AAAA-MM-DD. */
  data?: string;
  origem?: "Zenklub" | "Google";
};

/*
  Copiados do perfil público da Francisca na Zenklub, com o primeiro nome de
  cada paciente como aparece lá. Só publique depoimentos reais.

  A ordem agrupa textos de tamanho parecido: na grade de 3 colunas, cada linha
  fica com cards de altura próxima.
*/
export const DEPOIMENTOS: Depoimento[] = [
  {
    texto:
      "Escolhi a Francisca pela abordagem TCC e o currículo dela. Tem me ajudado muito, com leveza e franqueza. Estou gostando muito!",
    autor: "Larissa",
    data: "2026-03-12",
    origem: "Zenklub",
  },
  {
    texto:
      "Tem me ajudado muito a evoluir, é uma profissional calma, empática e que sabe te acolher e ouvir sem julgamentos.",
    autor: "Aline",
    data: "2025-12-04",
    origem: "Zenklub",
  },
  {
    texto:
      "Excelente profissional e um amor de pessoa, passa uma sensação de acolhimento e entende muito da sua área!",
    autor: "Arthur",
    data: "2026-10-06",
    origem: "Zenklub",
  },
  {
    texto:
      "Ótima terapeuta, tenho me sentido melhor quanto a ansiedade e o estresse que passo no dia a dia",
    autor: "Josiane",
    data: "2025-12-23",
    origem: "Zenklub",
  },
  {
    texto: "Ela é incrível e mto paciente. Tive duas sessões e já tem feito a diferença",
    autor: "Natasha",
    data: "2025-11-24",
    origem: "Zenklub",
  },
  {
    texto: "Muito bom encontrar uma profissional como a Francisca, acolhedora!",
    autor: "Jennifer",
    data: "2026-02-03",
    origem: "Zenklub",
  },
  {
    texto: "A melhor de todas! Dona Francisca tá mudando minha vida ❤️",
    autor: "Isadora",
    data: "2026-02-26",
    origem: "Zenklub",
  },
  {
    texto: "Ela é maravilhosa profissional e um amor de pessoa !",
    autor: "Carmen",
    data: "2025-12-22",
    origem: "Zenklub",
  },
  {
    texto: "Me senti a vontade em conversar",
    autor: "Vanessa",
    data: "2026-01-13",
    origem: "Zenklub",
  },
];
