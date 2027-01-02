type JsonLdProps = {
  data: Record<string, unknown>;
};

/** Insere dados estruturados (JSON-LD) na página para os buscadores. */
export function JsonLd({ data }: JsonLdProps) {
  // Escapa "<" para o JSON nunca fechar a tag <script> antes da hora
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
