/** Atalho para quem navega pelo teclado pular direto ao conteúdo. */
export function SkipLink() {
  return (
    <a
      href="#conteudo"
      className="absolute -top-16 left-4 z-[100] rounded-md bg-tinta px-4 py-2.5 text-papel focus:top-4"
    >
      Pular para o conteúdo
    </a>
  );
}
