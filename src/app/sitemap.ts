import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/** Gera o /sitemap.xml. Quando houver novas páginas, inclua-as aqui. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
