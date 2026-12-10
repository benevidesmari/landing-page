import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/** Gera o /robots.txt. Pré-visualizações da Vercel ficam fora do Google. */
export default function robots(): MetadataRoute.Robots {
  const ehPreview = Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production";

  if (ehPreview) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
