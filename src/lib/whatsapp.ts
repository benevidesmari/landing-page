import { site } from "@/config/site";

const MENSAGEM_PADRAO = "Olá, Francisca! Gostaria de agendar uma consulta.";

/** Link do WhatsApp com uma mensagem já escrita. */
export function linkWhatsapp(mensagem: string = MENSAGEM_PADRAO): string {
  return `https://wa.me/${site.contato.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
