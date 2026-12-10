import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      id="conteudo"
      className="mx-auto flex min-h-[60vh] max-w-site flex-col items-start justify-center px-gutter py-secao"
    >
      <h1 className="mb-5 text-t5">Esta página não existe</h1>
      <p className="text-pedra">O endereço pode ter mudado ou ter sido digitado errado.</p>
      <Link href="/" className="btn btn-tinta mt-4">
        Voltar para o início
      </Link>
    </main>
  );
}
