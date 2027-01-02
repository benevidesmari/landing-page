import type { MetadataRoute } from "next";
import { ehPreview, site } from "@/config/site";

/** Gera o /robots.txt. Pré-visualizações (deploys de teste) ficam fora do Google. */
export default function robots(): MetadataRoute.Robots {

  if (ehPreview) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
