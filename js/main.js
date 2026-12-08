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

/* ---------- Depoimentos (js/depoimentos.js) ---------- */
const lista = document.getElementById("lista-depoimentos");
const formatoData = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" });

(window.DEPOIMENTOS || []).forEach(({ texto, autor, data, origem }) => {
  const li = document.createElement("li");
  const quote = document.createElement("blockquote");

  const aspas = document.createElement("span");
  aspas.className = "aspas";
  aspas.setAttribute("aria-hidden", "true");
  aspas.textContent = "“";

  const p = document.createElement("p");
  p.textContent = texto;

  const cite = document.createElement("cite");
  const inicial = document.createElement("span");
  inicial.className = "inicial";
  inicial.setAttribute("aria-hidden", "true");
  inicial.textContent = autor.trim().charAt(0).toUpperCase();

  const quem = document.createElement("span");
  quem.textContent = autor;
  const detalhes = [origem && `via ${origem}`, data && formatoData.format(new Date(`${data}T12:00:00`))]
    .filter(Boolean)
    .join(", ");
  if (detalhes) {
    const d = document.createElement("span");
    d.className = "origem";
    d.textContent = detalhes;
    quem.append(d);
  }

  cite.append(inicial, quem);
  quote.append(aspas, p, cite);
  li.append(quote);
  lista.append(li);
});

/* ---------- Ano no rodapé ---------- */
document.getElementById("ano").textContent = new Date().getFullYear();
