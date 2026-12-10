import type { Metadata, Viewport } from "next";
import { Fraunces, Nunito } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/config/site";
import { dadosEstruturados } from "@/lib/structured-data";
import "./globals.css";

// Fontes servidas pelo próprio site (sem depender do Google Fonts no navegador)
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

// Deploys de pré-visualização da Vercel não devem aparecer no Google
const ehPreview = Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.titulo,
    template: `%s | ${site.nome}`,
  },
  description: site.descricao,
  keywords: [...site.palavrasChave],
  applicationName: site.nome,
  authors: [{ name: site.nome, url: site.url }],
  creator: site.nome,
  category: "health",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.nome,
    title: site.titulo,
    description: site.descricao,
  },
  twitter: {
    card: "summary_large_image",
    title: site.titulo,
    description: site.descricao,
  },
  robots: ehPreview
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: site.cores.papel,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.idioma} className={`${fraunces.variable} ${nunito.variable}`}>
      <body>
        <JsonLd data={dadosEstruturados()} />
        <SkipLink />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
