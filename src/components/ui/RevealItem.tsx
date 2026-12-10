"use client";

import { useReveal } from "@/hooks/useReveal";

type RevealItemProps = {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

/**
 * Item de lista (<li>) que anima sozinho quando entra na tela, pelo atributo
 * data-estado. Use as variantes do Tailwind no próprio item, por exemplo:
 * data-[estado=oculto]:opacity-0
 */
export function RevealItem({ className = "", style, children }: RevealItemProps) {
  const [ref, estado] = useReveal<HTMLLIElement>(0.2);

  return (
    <li ref={ref} data-estado={estado} style={style} className={className}>
      {children}
    </li>
  );
}
