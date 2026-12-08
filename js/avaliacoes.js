/*
  Avaliações dos pacientes, guardadas no Supabase.

  Configuração (passo a passo no README):
  1. Crie um projeto em https://supabase.com
  2. Rode o arquivo supabase/schema.sql no SQL Editor
  3. Em Project Settings > API, copie a "Project URL" e a chave pública
     ("publishable" ou "anon") e cole abaixo.

  A chave pública pode ficar no site: as regras do banco (RLS) só deixam
  enviar avaliações pendentes e ler as que a Francisca aprovou.
*/
const SUPABASE_URL = "";   // ex.: "https://abcdefgh.supabase.co"
const SUPABASE_KEY = "";   // ex.: "sb_publishable_..." ou "eyJhbGciOi..."

const TABELA = `${SUPABASE_URL}/rest/v1/avaliacoes`;
const configurado = Boolean(SUPABASE_URL && SUPABASE_KEY);

function cabecalhos(extra = {}) {
  const h = { apikey: SUPABASE_KEY, "Content-Type": "application/json", ...extra };
  // Chaves antigas (JWT) também precisam ir no Authorization
  if (SUPABASE_KEY.startsWith("eyJ")) h.Authorization = `Bearer ${SUPABASE_KEY}`;
  return h;
}

/* ---------- Exibição ---------- */
const lista = document.getElementById("lista-depoimentos");
const mediaSite = document.getElementById("media-site");

const formatoData = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" });

function estrelas(nota) {
  const span = document.createElement("span");
  span.className = "estrelas";
  span.setAttribute("role", "img");
  span.setAttribute("aria-label", `Nota ${nota} de 5`);
  span.textContent = "★".repeat(nota) + "☆".repeat(5 - nota);
  return span;
}

function itemAvaliacao({ nome, nota, comentario, data, origem }) {
  const li = document.createElement("li");
  const quote = document.createElement("blockquote");

  if (nota) quote.append(estrelas(nota));

  const p = document.createElement("p");
  p.textContent = `“${comentario}”`;

  const cite = document.createElement("cite");
  cite.textContent = nome;
  const detalhes = [origem && `via ${origem}`, data && formatoData.format(new Date(data))]
    .filter(Boolean)
    .join(", ");
  if (detalhes) {
    const d = document.createElement("span");
    d.className = "origem";
    d.textContent = `, ${detalhes}`;
    cite.append(d);
  }

  quote.append(p, cite);
  li.append(quote);
  return li;
}

async function carregarAvaliacoes() {
  // Depoimentos curados (ex.: Zenklub), em js/depoimentos.js
  const curados = (window.DEPOIMENTOS || []).map((d) => ({
    nome: d.autor,
    comentario: d.texto,
    nota: d.nota,
    data: d.data && `${d.data}T12:00:00`,
    origem: d.origem,
  }));

  let doSite = [];
  if (configurado) {
    try {
      const url = `${TABELA}?select=nome,nota,comentario,criado_em&order=criado_em.desc&limit=30`;
      const resp = await fetch(url, { headers: cabecalhos() });
      if (resp.ok) {
        doSite = (await resp.json()).map((a) => ({
          nome: a.nome,
          nota: a.nota,
          comentario: a.comentario,
          data: a.criado_em,
        }));
      }
    } catch {
      /* Sem conexão: mostra só os depoimentos curados */
    }
  }

  lista.replaceChildren(...[...doSite, ...curados].map(itemAvaliacao));

  if (doSite.length) {
    const media = doSite.reduce((s, a) => s + a.nota, 0) / doSite.length;
    const mediaTxt = media.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const qtd = doSite.length === 1 ? "1 avaliação" : `${doSite.length} avaliações`;
    mediaSite.textContent = `Média ${mediaTxt} de 5 em ${qtd} feitas aqui no site.`;
    mediaSite.hidden = false;
  }
}

carregarAvaliacoes();

/* ---------- Formulário ---------- */
const form = document.getElementById("form-avaliacao");
const status = form.querySelector(".form__status");
const botao = form.querySelector("button[type=submit]");

function mostrarStatus(msg, tipo = "") {
  status.textContent = msg;
  status.className = `form__status ${tipo}`;
}

form.addEventListener("input", (e) => e.target.removeAttribute("aria-invalid"));

function validar() {
  const nota = form.querySelector("input[name=nota]:checked");
  const nome = form.nome.value.trim();
  const comentario = form.comentario.value.trim();

  form.nome.setAttribute("aria-invalid", String(!nome));
  form.comentario.setAttribute("aria-invalid", String(comentario.length < 10));

  if (!nota) return ["Escolha uma nota de 1 a 5 estrelas.", form.querySelector("#nota-1")];
  if (!nome) return ["Preencha seu nome ou suas iniciais.", form.nome];
  if (comentario.length < 10) return ["Escreva um comentário com pelo menos 10 caracteres.", form.comentario];
  if (!form.autorizado.checked) return ["Marque a autorização para que a avaliação possa ser publicada.", form.autorizado];
  return [null];
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Robôs costumam preencher o campo invisível
  if (form.site.value) return;

  const [erro, campo] = validar();
  if (erro) {
    mostrarStatus(erro, "erro");
    campo.focus();
    return;
  }

  if (!configurado) {
    mostrarStatus("O envio de avaliações ainda não está configurado.", "erro");
    return;
  }

  botao.disabled = true;
  mostrarStatus("Enviando…");

  try {
    const resp = await fetch(TABELA, {
      method: "POST",
      headers: cabecalhos({ Prefer: "return=minimal" }),
      body: JSON.stringify({
        nome: form.nome.value.trim(),
        nota: Number(form.querySelector("input[name=nota]:checked").value),
        comentario: form.comentario.value.trim(),
        autorizado: true,
      }),
    });
    if (!resp.ok) throw new Error(resp.status);

    form.reset();
    form.querySelectorAll("[aria-invalid]").forEach((c) => c.removeAttribute("aria-invalid"));
    mostrarStatus("Avaliação enviada. Obrigada! Ela aparece aqui depois de revisada.", "ok");
  } catch {
    mostrarStatus("Não foi possível enviar agora. Tente de novo em alguns minutos.", "erro");
  } finally {
    botao.disabled = false;
  }
});
