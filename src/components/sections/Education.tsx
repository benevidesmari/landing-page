import { FORMACAO, FORMACAO_COMPLEMENTAR } from "@/content/formacao";

export function Education() {
  return (
    <section
      id="formacao"
      aria-labelledby="form-titulo"
      className="mx-auto grid max-w-site gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-8 px-gutter py-secao md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div className="self-start md:sticky md:top-28">
        <h2 id="form-titulo" className="max-w-[10ch]">
          Formação e certificações
        </h2>
      </div>

      <ol>
        {FORMACAO.map((item) => (
          <li
            key={item.curso}
            className="grid gap-1 border-t border-linha py-[1.4rem] last:border-b md:grid-cols-[8rem_minmax(0,1fr)] md:gap-6"
          >
            <span className="pt-[0.3rem] text-t0 text-pedra">{item.ano}</span>
            <div>
              <h3 className="font-sans text-t2 leading-[1.35] font-semibold">{item.curso}</h3>
              <p className="mt-1 mb-0 text-t1 text-pedra">{item.instituicao}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mb-0 text-t1 text-pedra md:col-start-2">{FORMACAO_COMPLEMENTAR}</p>
    </section>
  );
}
