import { Api } from "../api.js";

export class PartnersView {
  constructor({ onSelectCompany }) {
    this.onSelect = onSelectCompany || (() => {});
    this.state = { page: 1, pageSize: 10, search: "" };
  }

  async render() {
    const { results, count } = await Api.getCompanies({
      page: this.state.page,
      page_size: this.state.pageSize,
      search: this.state.search,
    });

    const rows = results
      .map(
        (c) => `
      <tr data-id="${c.empresa_id}" class="row-click">
        <td>${c.nome}</td>
        <td>${c.cnpj}</td>
        <td>R$ ${Intl.NumberFormat("pt-BR").format(c.renda_mensal)}</td>
        <td>${c.relacionamento}</td>
        <td>R$ ${Intl.NumberFormat("pt-BR").format(c.credito)}</td>
        <td>${c.status}</td>
      </tr>`
      )
      .join("");

    const totalPages = Math.max(1, Math.ceil(count / this.state.pageSize));

    return `
      <div class="card panel">
        <h2 class="panel-title">Todos os nossos parceiros</h2>

        <div class="tools">
          <input id="search" class="input" type="search" placeholder="Buscar por CNPJ ou Nome" value="${this.state.search}" />
          <button id="btnSearch" class="btn">Buscar</button>
        </div>

        <div class="table-wrap">
          <table class="table" aria-label="Tabela de parceiros">
            <thead>
              <tr>
                <th>Nome</th>
                <th>CNPJ</th>
                <th>Renda Mensal</th>
                <th>Relacionamento</th>
                <th>Crédito</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${rows || `<tr><td colspan="6" class="small">Nenhum parceiro encontrado</td></tr>`}
            </tbody>
          </table>
        </div>

        <div class="paginator">
          <button id="prev" class="btn" ${this.state.page<=1?"disabled":""}>Anterior</button>
          <span class="small" style="align-self:center">Página ${this.state.page} de ${totalPages}</span>
          <button id="next" class="btn" ${this.state.page>=totalPages?"disabled":""}>Próxima</button>
        </div>
      </div>
    `;
  }

  async mounted() {
    // click nas linhas
    document.querySelectorAll(".row-click").forEach((tr) => {
      tr.addEventListener("click", () => {
        const id = tr.getAttribute("data-id");
        this.onSelect(+id);
        location.hash = `#/details/${id}`;
      });
    });

    // paginação
    document.getElementById("prev")?.addEventListener("click", async () => {
      if (this.state.page > 1) {
        this.state.page--;
        document.getElementById("app").innerHTML = await this.render();
        await this.mounted();
      }
    });
    document.getElementById("next")?.addEventListener("click", async () => {
      this.state.page++;
      document.getElementById("app").innerHTML = await this.render();
      await this.mounted();
    });

    // busca
    const doSearch = async () => {
      this.state.search = document.getElementById("search").value;
      this.state.page = 1;
      document.getElementById("app").innerHTML = await this.render();
      await this.mounted();
    };
    document.getElementById("btnSearch")?.addEventListener("click", doSearch);
    document.getElementById("search")?.addEventListener("keyup", (e) => {
      if (e.key === "Enter") doSearch();
    });
  }
}
