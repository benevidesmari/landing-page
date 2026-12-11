export type Reestruturacao = {
  /** Nome do tipo de pensamento distorcido, como é chamado na TCC. */
  distorcao: string;
  /** O pensamento automático, como ele costuma aparecer. */
  automatico: string;
  /** Um jeito mais equilibrado de ver a mesma situação. */
  alternativo: string;
};

/**
 * Exemplos da demonstração "pensamento automático → pensamento alternativo"
 * na seção da TCC. São ilustrativos: mostram a ideia, sem prometer resultado.
 */
export const REESTRUTURACOES: Reestruturacao[] = [
  {
    distorcao: "Catastrofização",
    automatico: "Vai dar tudo errado.",
    alternativo: "Não sei como vai ser, mas já passei por coisas difíceis antes.",
  },
  {
    distorcao: "Generalização",
    automatico: "Eu nunca faço nada direito.",
    alternativo: "Errei desta vez. Isso não apaga o que já fiz bem.",
  },
  {
    distorcao: "Tudo ou nada",
    automatico: "Se não der para fazer perfeito, nem começo.",
    alternativo: "Feito aos poucos já é melhor do que não feito.",
  },
  {
    distorcao: "Leitura mental",
    automatico: "Ela não respondeu. Deve estar com raiva de mim.",
    alternativo: "Ela pode só estar ocupada. Posso perguntar em vez de supor.",
  },
];

export type Etapa = {
  titulo: string;
  descricao: string;
};

/** Etapas do tratamento na TCC, em ordem. */
export const ETAPAS: Etapa[] = [
  {
    titulo: "Acolhimento e avaliação",
    descricao:
      "Nas primeiras sessões, conheço sua história, o que trouxe você até aqui e como isso aparece na sua rotina.",
  },
  {
    titulo: "Entendimento e metas",
    descricao:
      "Montamos juntos um mapa de como seus pensamentos, emoções e comportamentos se conectam, e definimos objetivos concretos.",
  },
  {
    titulo: "Estratégias na prática",
    descricao:
      "Trabalhamos técnicas para questionar pensamentos automáticos, regular emoções e enfrentar situações evitadas, com exercícios entre as sessões.",
  },
  {
    titulo: "Autonomia",
    descricao:
      "O objetivo é que você se torne seu próprio terapeuta, com um plano para reconhecer sinais de alerta e evitar recaídas.",
  },
];
