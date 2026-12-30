/**
 * Perguntas frequentes, mostradas como uma conversa: a pergunta é o balão de
 * quem visita o site e a resposta é o balão da Francisca (em primeira pessoa).
 *
 * Observação: o Código de Ética do psicólogo (art. 20) não permite usar o preço
 * como propaganda, por isso os valores não aparecem aqui.
 */
export type Pergunta = {
  id: string;
  pergunta: string;
  resposta: string;
};

export const PERGUNTAS: Pergunta[] = [
  {
    id: "online",
    pergunta: "Como funciona a terapia online?",
    resposta:
      "As sessões são por videochamada, no horário que a gente combinar. Você só precisa de um lugar reservado, onde se sinta à vontade para falar, e de uma internet estável.",
  },
  {
    id: "duracao",
    pergunta: "Quanto tempo dura cada sessão?",
    resposta: "Cada sessão dura 50 minutos e normalmente acontece uma vez por semana.",
  },
  {
    id: "convenio",
    pergunta: "Você atende por convênio?",
    resposta:
      "Atendo particular e também por convênio (por reembolso). Me mande uma mensagem com o nome do seu plano que eu confirmo para você. Em todas as sessões eu emito nota fiscal.",
  },
  {
    id: "primeira",
    pergunta: "Como é o primeiro encontro?",
    resposta:
      "É uma conversa de 15 minutos para a gente se conhecer, sem compromisso. Você me conta o que está buscando, tira suas dúvidas e, se fizer sentido seguir, combinamos os horários e os valores.",
  },
  {
    id: "bariatrica",
    pergunta: "Quanto tempo leva o laudo para a bariátrica?",
    resposta:
      "A avaliação tem de 6 a 7 encontros, normalmente um por semana. Então o laudo costuma ficar pronto em cerca de um mês e meio.",
  },
];
