export type Servico = {
  titulo: string;
  descricao: string;
};

/** Quadros atendidos (seção "Com o que posso ajudar"). */
export const SERVICOS: Servico[] = [
  {
    titulo: "Ansiedade e TAG",
    descricao:
      "Preocupação constante, tensão no corpo, dificuldade de desligar a mente e crises de ansiedade.",
  },
  {
    titulo: "Depressão",
    descricao: "Desânimo persistente, perda de interesse, cansaço e pensamentos de autocrítica.",
  },
  {
    titulo: "TDAH em adultos",
    descricao:
      "Dificuldade de foco, procrastinação, desorganização e a culpa que costuma vir junto.",
  },
  {
    titulo: "Transtorno bipolar",
    descricao:
      "Acompanhamento psicológico para compreender as oscilações de humor e fortalecer a rotina de cuidado.",
  },
  {
    titulo: "Conflitos familiares",
    descricao:
      "Manejo das emoções que geram instabilidade e desgaste nas relações mais próximas.",
  },
];

export const AVALIACAO_BARIATRICA = {
  titulo: "Avaliação psicológica para cirurgia bariátrica",
  descricao:
    "Avaliação e emissão de laudo psicológico para cirurgia bariátrica e reparadora pós-bariátrica, conforme exigido pelas equipes médicas e convênios. O processo inclui entrevistas e instrumentos de avaliação, com orientação sobre cada etapa.",
  mensagemWhatsapp:
    "Olá, Francisca! Gostaria de saber mais sobre a avaliação para cirurgia bariátrica.",
};
