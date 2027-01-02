import { Bookshelf } from "@/components/sections/education/Bookshelf";

export function Education() {
  return (
    <section
      id="formacao"
      aria-labelledby="form-titulo"
      className="mx-auto grid max-w-site gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-10 px-gutter py-secao md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div className="self-start md:sticky md:top-28">
        <h2 id="form-titulo" className="mb-4 max-w-[10ch]">
          Formação e certificações
        </h2>
        <p className="mb-0 text-t1 text-pedra">Toque ou clique em um livro para abri-lo.</p>
      </div>

      <Bookshelf />
    </section>
  );
}
