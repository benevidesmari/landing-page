import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/** Gera o /manifest.webmanifest (nome, cores e ícones do site). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.nome} · ${site.profissao}`,
    short_name: site.nome,
    description: site.descricao,
    lang: site.idioma,
    start_url: "/",
    display: "browser",
    background_color: site.cores.papel,
    theme_color: site.cores.lilas,
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
