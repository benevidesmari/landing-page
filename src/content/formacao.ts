export type Formacao = {
  /** Ano de conclusão, ou "Em andamento". */
  ano: string;
  curso: string;
  instituicao: string;
};

/** Formação e certificações, da mais recente para a mais antiga. */
export const FORMACAO: Formacao[] = [
  {
    ano: "Em andamento",
    curso: "Pós-graduação em Neurociências Aplicadas à Saúde Mental",
    instituicao: "Wainer Psicologia",
  },
  { ano: "Em andamento", curso: "Pós-graduação em Neurociências", instituicao: "UNASP" },
  {
    ano: "Em andamento",
    curso: "Formação continuada na prática clínica",
    instituicao: "Com Fernanda Landeiro",
  },
  {
    ano: "2023",
    curso: "Especialização em Terapia Cognitivo-Comportamental",
    instituicao: "Wainer Psicologia",
  },
  {
    ano: "2023",
    curso: "Terapia do Esquema para os Transtornos de Personalidade Borderline e Narcisista",
    instituicao: "Curso de extensão",
  },
  {
    ano: "2022",
    curso: "Psicóloga parceira do Instituto Amare de Psicologia",
    instituicao: "Atendimento clínico, plantão psicológico e avaliação para cirurgia bariátrica",
  },
  {
    ano: "2021",
    curso: "Terapia Cognitivo-Comportamental: Dependência Química",
    instituicao: "Wainer Psicologia",
  },
  { ano: "2020", curso: "Graduação em Psicologia", instituicao: "Universidade Paulista (UNIP)" },
];

export const FORMACAO_COMPLEMENTAR =
  "Também: Intervenção em TDAH em Adultos com aplicação da ETDAH-AD (Ello Cursos).";
