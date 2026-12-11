import { site } from "@/config/site";
import { MENSAGEM_PADRAO } from "@/content/mensagens";

/** Link do WhatsApp com uma mensagem já escrita. */
export function linkWhatsapp(mensagem: string = MENSAGEM_PADRAO): string {
  return `https://wa.me/${site.contato.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
