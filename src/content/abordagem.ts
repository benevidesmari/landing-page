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
