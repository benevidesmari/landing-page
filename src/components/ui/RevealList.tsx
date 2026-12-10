"use client";

import { useReveal } from "@/hooks/useReveal";

type RevealListProps = {
  className?: string;
  children: React.ReactNode;
};

/**
 * Lista ordenada que avisa aos itens quando entrou na tela, pelo atributo
 * data-estado. Os itens animam com as variantes do Tailwind, por exemplo:
 * group-data-[estado=oculto]:opacity-0
 */
export function RevealList({ className = "", children }: RevealListProps) {
  const [ref, estado] = useReveal<HTMLOListElement>();

  return (
    <ol ref={ref} data-estado={estado} className={`group ${className}`}>
      {children}
    </ol>
  );
}
