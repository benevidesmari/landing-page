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

/* ---------- Ano no rodapé ---------- */
document.getElementById("ano").textContent = new Date().getFullYear();
