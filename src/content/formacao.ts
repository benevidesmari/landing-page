export type Formacao = {
  /** Título curto, escrito na lombada do livro na estante. */
  lombada: string;
  curso: string;
  instituicao: string;
  /** Ano de conclusão. Sem ano quando a data não é conhecida. */
  ano?: string;
  emAndamento?: boolean;
};

/** Formação e certificações, da mais recente para a mais antiga. */
export const FORMACAO: Formacao[] = [
  {
    lombada: "Neurociências aplicadas",
    curso: "Pós-graduação em Neurociências Aplicadas à Saúde Mental",
    instituicao: "Wainer Psicologia",
    emAndamento: true,
  },
  {
    lombada: "Neurociências",
    curso: "Pós-graduação em Neurociências",
    instituicao: "UNASP",
    emAndamento: true,
  },
  {
    lombada: "Prática clínica",
    curso: "Formação continuada na prática clínica",
    instituicao: "Com Fernanda Landeiro",
    emAndamento: true,
  },
  {
    lombada: "Especialização em TCC",
    curso: "Especialização em Terapia Cognitivo-Comportamental",
    instituicao: "Wainer Psicologia",
    ano: "2023",
  },
  {
    lombada: "Terapia do Esquema",
    curso: "Terapia do Esquema para os Transtornos de Personalidade Borderline e Narcisista",
    instituicao: "Curso de extensão",
    ano: "2023",
  },
  {
    lombada: "Instituto Amare",
    curso: "Psicóloga parceira do Instituto Amare de Psicologia",
    instituicao: "Atendimento clínico, plantão psicológico e avaliação para cirurgia bariátrica",
    ano: "2022",
  },
  {
    lombada: "Dependência química",
    curso: "Terapia Cognitivo-Comportamental: Dependência Química",
    instituicao: "Wainer Psicologia",
    ano: "2021",
  },
  {
    lombada: "Graduação em Psicologia",
    curso: "Graduação em Psicologia",
    instituicao: "Universidade Paulista (UNIP)",
    ano: "2020",
  },
  {
    lombada: "TDAH em adultos",
    curso: "Intervenção em TDAH em Adultos com aplicação da ETDAH-AD",
    instituicao: "Ello Cursos",
  },
];
