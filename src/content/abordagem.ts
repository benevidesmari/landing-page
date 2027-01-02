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

export type Reacao = {
  pensamento: string;
  emocao: string;
  comportamento: string;
};

export type Situacao = {
  /** Rótulo curto do botão de escolha. */
  rotulo: string;
  /** A situação, descrita por inteiro. */
  descricao: string;
  automatico: Reacao;
  equilibrado: Reacao;
};

/**
 * Situações do triângulo da TCC (pensamento, emoção e comportamento).
 * Mostram como um mesmo acontecimento leva a reações diferentes conforme o
 * pensamento. São ilustrativas, sem prometer resultado.
 */
export const SITUACOES: Situacao[] = [
  {
    rotulo: "Mensagem sem resposta",
    descricao: "Mandei uma mensagem e não me responderam.",
    automatico: {
      pensamento: "Fiz algo errado. Ela está brava comigo.",
      emocao: "Ansiedade e insegurança",
      comportamento: "Fico conferindo o celular e mando várias mensagens.",
    },
    equilibrado: {
      pensamento: "Ela pode estar ocupada. Depois eu pergunto.",
      emocao: "Tranquilidade, com um pouco de expectativa",
      comportamento: "Sigo o meu dia e retomo a conversa mais tarde.",
    },
  },
  {
    rotulo: "Crítica no trabalho",
    descricao: "Recebi uma crítica no trabalho.",
    automatico: {
      pensamento: "Sou incompetente. Vão me mandar embora.",
      emocao: "Vergonha e medo",
      comportamento: "Evito a liderança e travo nas próximas tarefas.",
    },
    equilibrado: {
      pensamento: "É um ponto a melhorar, não um resumo de quem eu sou.",
      emocao: "Desconforto, mas com disposição",
      comportamento: "Peço orientação e ajusto o que foi apontado.",
    },
  },
  {
    rotulo: "Apresentação amanhã",
    descricao: "Tenho uma apresentação importante amanhã.",
    automatico: {
      pensamento: "Vou travar e todo mundo vai perceber.",
      emocao: "Medo e tensão no corpo",
      comportamento: "Adio a preparação e durmo mal.",
    },
    equilibrado: {
      pensamento: "Posso sentir nervosismo e, mesmo assim, apresentar bem.",
      emocao: "Nervosismo, mas sob controle",
      comportamento: "Ensaio algumas vezes e vou dormir cedo.",
    },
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
