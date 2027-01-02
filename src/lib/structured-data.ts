import fotoSobre from "@/assets/images/francisca-sobre.jpg";
import { site } from "@/config/site";
import { AVALIACAO_BARIATRICA, SERVICOS } from "@/content/servicos";

/**
 * Dados estruturados (schema.org em JSON-LD) para o Google entender quem é a
 * profissional, o que ela atende e como contatá-la.
 *
 * As notas da Zenklub não entram aqui de propósito: o Google não aceita marcar
 * avaliações de terceiros ou da própria empresa como "estrelas" no resultado.
 */
export function dadosEstruturados() {
  const ids = {
    site: `${site.url}/#website`,
    pessoa: `${site.url}/#francisca`,
    servico: `${site.url}/#atendimento`,
    video: `${site.url}/#video`,
  };
  const imagem = `${site.url}${fotoSobre.src}`;
  const servicos = [
    ...SERVICOS.map((s) => ({ nome: s.titulo, descricao: s.descricao })),
    { nome: AVALIACAO_BARIATRICA.titulo, descricao: AVALIACAO_BARIATRICA.descricao },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ids.site,
        url: site.url,
        name: site.nome,
        description: site.descricao,
        inLanguage: site.idioma,
        publisher: { "@id": ids.pessoa },
      },
      {
        "@type": "Person",
        "@id": ids.pessoa,
        name: site.nome,
        alternateName: site.nomeCompleto,
        jobTitle: site.profissao,
        description: site.descricao,
        url: site.url,
        image: imagem,
        email: `mailto:${site.contato.email}`,
        telephone: site.contato.telefoneInternacional,
        knowsLanguage: site.idioma,
        knowsAbout: [
          "Terapia Cognitivo-Comportamental",
          "Ansiedade",
          "Depressão",
          "TDAH em adultos",
          "Transtorno bipolar",
          "Avaliação psicológica para cirurgia bariátrica",
        ],
        alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Paulista (UNIP)" },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "Registro profissional",
          name: site.crp,
          recognizedBy: {
            "@type": "Organization",
            name: "Conselho Regional de Psicologia de São Paulo (CRP-06)",
            url: "https://www.crpsp.org/",
          },
        },
        worksFor: { "@id": ids.servico },
        sameAs: [site.perfis.zenklub],
      },
      {
        "@type": "ProfessionalService",
        "@id": ids.servico,
        name: `${site.nome} · ${site.profissao}`,
        url: site.url,
        image: imagem,
        description: site.descricao,
        // Atendimento 100% online, por videochamada
        serviceType: "Psicoterapia online",
        email: site.contato.email,
        telephone: site.contato.telefoneInternacional,
        areaServed: { "@type": "Country", name: "Brasil" },
        availableLanguage: site.idioma,
        employee: { "@id": ids.pessoa },
        sameAs: [site.perfis.zenklub],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Atendimentos",
          itemListElement: servicos.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.nome, description: s.descricao },
          })),
        },
      },
      {
        "@type": "VideoObject",
        "@id": ids.video,
        name: site.video.titulo,
        description: site.video.descricao,
        thumbnailUrl: `https://i.ytimg.com/vi/${site.video.id}/hqdefault.jpg`,
        uploadDate: site.video.publicadoEm,
        duration: site.video.duracao,
        embedUrl: `https://www.youtube-nocookie.com/embed/${site.video.id}`,
        contentUrl: `https://www.youtube.com/watch?v=${site.video.id}`,
        inLanguage: site.idioma,
        about: { "@id": ids.pessoa },
      },
    ],
  };
}
