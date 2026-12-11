/**
 * Assuntos do "Monte sua primeira mensagem", no card de contato.
 * Cada assunto preenche a mensagem que abre no WhatsApp (e no e-mail).
 */
export type Assunto = {
  id: string;
  rotulo: string;
  mensagem: string;
};

export const MENSAGEM_PADRAO = "Olá, Francisca! Gostaria de agendar uma consulta.";

export const ASSUNTOS: Assunto[] = [
  {
    id: "ansiedade",
    rotulo: "Ansiedade",
    mensagem:
      "Olá, Francisca! Tenho sentido muita ansiedade e gostaria de saber como funciona o acompanhamento com você.",
  },
  {
    id: "tdah",
    rotulo: "TDAH",
    mensagem:
      "Olá, Francisca! Gostaria de conversar sobre TDAH na vida adulta e saber como funciona o acompanhamento.",
  },
  {
    id: "bariatrica",
    rotulo: "Laudo para bariátrica",
    mensagem:
      "Olá, Francisca! Preciso da avaliação psicológica para a cirurgia bariátrica e gostaria de saber como funciona.",
  },
  {
    id: "nao-sei",
    rotulo: "Ainda não sei",
    mensagem:
      "Olá, Francisca! Ainda não sei bem por onde começar, mas gostaria de conversar sobre a terapia.",
  },
];
