import { OverviewView } from "./views/OverviewView.js";
import { PartnersView } from "./views/PartnersView.js";
import { DetailsView } from "./views/DetailsView.js";

const routes = [
  { path: /^#\/?$/, view: OverviewView, title: "Visão Geral" },
  { path: /^#\/overview$/, view: OverviewView, title: "Visão Geral" },
  { path: /^#\/partners$/, view: PartnersView, title: "Nossos Parceiros" },
  { path: /^#\/details\/(\d+)$/, view: DetailsView, title: "Detalhes" },
];

let titleCb = () => {};

export function setPageTitle(cb) {
  titleCb = cb;
}

function toggleBackButton(isDetails) {
  const btn = document.getElementById("backBtn");
  if (!btn) return;
  if (isDetails) {
    btn.classList.add("show");
  } else {
    btn.classList.remove("show");
  }
}

let backBound = false;
function bindBackButton() {
  if (backBound) return;
  const btn = document.getElementById("backBtn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    location.hash = "#/partners";
  });
  backBound = true;
}

// render raiz
async function render() {
  const hash = location.hash || "#/overview";
  const match = routes.find((r) => r.path.test(hash)) || routes[0];

  const container = document.getElementById("app");
  container.innerHTML = `<div class="skeleton card"></div>`;

  // extrai params (ex: id)
  const params = (hash.match(match.path) || []).slice(1);

  // título + botão voltar
  titleCb(match.title);
  toggleBackButton(/^#\/details\//.test(hash));
  bindBackButton();

  const view = new match.view({ params });
  const html = await view.render();
  container.innerHTML = html;
  await view.mounted?.();
}

export function initRouter() {
  window.addEventListener("hashchange", render);
  window.addEventListener("load", render);
}
