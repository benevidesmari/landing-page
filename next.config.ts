import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Não expõe "X-Powered-By: Next.js" nas respostas
  poweredByHeader: false,
  // Só no modo de desenvolvimento (npm run dev): libera abrir o site pelo IP da
  // máquina na rede local (ex.: pelo celular). Se o IP mudar, atualize aqui.
  allowedDevOrigins: ["192.168.1.42"],
  // Cabeçalhos de segurança enviados em todas as páginas
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // O navegador não "adivinha" o tipo dos arquivos
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Outros sites não podem exibir este dentro de um iframe
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Ao clicar num link externo, só o domínio é enviado, não o endereço completo
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // O site não usa câmera, microfone nem localização
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  images: {
    // Formatos modernos e mais leves, quando o navegador aceita
    formats: ["image/avif", "image/webp"],
    // Capa do vídeo de apresentação, vinda do YouTube
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
};

export default nextConfig;
