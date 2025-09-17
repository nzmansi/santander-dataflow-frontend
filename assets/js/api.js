// API adapter simples, SEM fallback embutido
const USE_MOCK = true; // mudar para false quando o backend estiver pronto
const API_BASE = "http://localhost:8000"; // ajuste quando usar API real

async function fetchJson(url) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status} ao buscar ${url}`);
  return res.json();
}

export const Api = {
  async getSummary() {
    if (USE_MOCK) {
      // lê diretamente da pasta /mock na raiz do projeto
      return fetchJson("mock/summary.json");
    }
    return fetchJson(`${API_BASE}/api/summary`);
  },

  async getCompanies({ search = "", page = 1, page_size = 50 } = {}) {
    if (USE_MOCK) {
      const list = await fetchJson("mock/companies.json");
      const term = search.trim().toLowerCase();
      let filtered = list;
      if (term) {
        filtered = list.filter(
          (c) =>
            c.cnpj.replace(/\D/g, "").includes(term.replace(/\D/g, "")) ||
            c.nome.toLowerCase().includes(term)
        );
      }
      return {
        count: filtered.length,
        results: filtered.slice((page - 1) * page_size, page * page_size),
      };
    }
    const q = new URLSearchParams({ search, page, page_size });
    return fetchJson(`${API_BASE}/api/companies?${q.toString()}`);
  },

  async getCompanyById(id) {
    if (USE_MOCK) {
      return fetchJson(`mock/company_${id}.json`);
    }
    return fetchJson(`${API_BASE}/api/companies/${id}`);
  },
};
