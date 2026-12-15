import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Não expõe "X-Powered-By: Next.js" nas respostas
  poweredByHeader: false,
  images: {
    // Formatos modernos e mais leves, quando o navegador aceita
    formats: ["image/avif", "image/webp"],
    // Capa do vídeo de apresentação, vinda do YouTube
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
};

export default nextConfig;
