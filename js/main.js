/*
  Endereço que recebe os depoimentos enviados pelo formulário.
  Crie um formulário gratuito em https://formspree.io e cole a URL aqui
  (algo como "https://formspree.io/f/abcdwxyz").
  Enquanto ficar vazio, o envio abre o e-mail do paciente já preenchido.
*/
const FORM_ENDPOINT = "";
const EMAIL_CONTATO = "psicofranbenevides@gmail.com";

/* ---------- Menu mobile ---------- */
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");

function fecharMenu() {
  menuBtn.setAttribute("aria-expanded", "false");
  menu.classList.remove("aberto");
}

menuBtn.addEventListener("click", () => {
  const aberto = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", String(!aberto));
  menu.classList.toggle("aberto", !aberto);
});

menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) fecharMenu();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") fecharMenu();
});

/* ---------- Depoimentos ---------- */
const lista = document.getElementById("lista-depoimentos");

(window.DEPOIMENTOS || []).forEach(({ texto, autor, origem }) => {
  const li = document.createElement("li");
  const quote = document.createElement("blockquote");
  const p = document.createElement("p");
  p.textContent = `“${texto}”`;
  const cite = document.createElement("cite");
  cite.textContent = autor;
  if (origem) {
    const o = document.createElement("span");
    o.className = "origem";
    o.textContent = `, via ${origem}`;
    cite.append(o);
  }
  quote.append(p, cite);
  li.append(quote);
  lista.append(li);
});

/* ---------- Formulário de depoimento ---------- */
const form = document.getElementById("form-depoimento");
const status = form.querySelector(".form__status");

function mostrarStatus(msg, tipo) {
  status.textContent = msg;
  status.className = `form__status ${tipo}`;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = form.nome;
  const texto = form.depoimento;
  const autorizacao = form.autorizacao;

  [nome, texto].forEach((campo) =>
    campo.setAttribute("aria-invalid", String(!campo.value.trim()))
  );

  if (!nome.value.trim() || !texto.value.trim()) {
    mostrarStatus("Preencha seu nome ou iniciais e o depoimento.", "erro");
    (nome.value.trim() ? texto : nome).focus();
    return;
  }
  if (!autorizacao.checked) {
    mostrarStatus("Marque a autorização para que o depoimento possa ser publicado.", "erro");
    autorizacao.focus();
    return;
  }

  if (!FORM_ENDPOINT) {
    const assunto = encodeURIComponent("Depoimento para o site");
    const corpo = encodeURIComponent(
      `${texto.value.trim()}\n\nAssinatura: ${nome.value.trim()}\nAutorizo a publicação deste depoimento no site.`
    );
    window.location.href = `mailto:${EMAIL_CONTATO}?subject=${assunto}&body=${corpo}`;
    mostrarStatus("Abrimos seu e-mail com o depoimento preenchido. É só enviar.", "ok");
    return;
  }

  const botao = form.querySelector("button");
  botao.disabled = true;
  mostrarStatus("Enviando…", "");

  try {
    const resp = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    });
    if (!resp.ok) throw new Error(resp.status);
    form.reset();
    mostrarStatus("Depoimento enviado. Obrigada! Ele aparece aqui depois da revisão.", "ok");
  } catch {
    mostrarStatus(`Não foi possível enviar agora. Tente de novo ou escreva para ${EMAIL_CONTATO}.`, "erro");
  } finally {
    botao.disabled = false;
  }
});

/* ---------- Ano no rodapé ---------- */
document.getElementById("ano").textContent = new Date().getFullYear();
