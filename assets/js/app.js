import { initRouter, setPageTitle } from "./router.js";

// Destaca o botão ativo no menu
function updateActiveNav(hash) {
  const links = document.querySelectorAll(".nav a.nav-btn");
  links.forEach((a) => a.classList.remove("is-active"));
  const active = document.querySelector(`.nav a[href="${hash}"]`);
  if (active) active.classList.add("is-active");
}

window.addEventListener("hashchange", () => {
  updateActiveNav(location.hash || "#/overview");
});

initRouter();

// título da página
setPageTitle((title) => {
  document.getElementById("pageTitle").textContent = title;
});

// estado inicial
updateActiveNav(location.hash || "#/overview");
