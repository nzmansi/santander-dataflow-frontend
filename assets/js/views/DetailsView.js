import { Api } from "../api.js";
import { makeBars } from "../components/charts.js";

export class DetailsView {
  constructor({ params }) {
    this.id = params?.[0];
  }

  async render() {
    const c = await Api.getCompanyById(this.id);

    return `
      <div class="grid cols-1">
        <div class="card panel">
          <div class="panel-header">
            <h2 class="panel-title">Detalhes da ${c.nome}</h2>
            <p class="panel-subtitle">CNPJ: ${c.cnpj}</p>
          </div>

          <div class="center" style="padding:8px">
            <div style="width:100%; max-width:960px">
              <canvas id="bars"></canvas>
            </div>
          </div>
        </div>

        <div class="grid cols-4">
          <div class="kpi"><h3>Ciclo de vida</h3><div class="value">${c.ciclo_vida}</div></div>
          <div class="kpi"><h3>Classe de Relacionamento</h3><div class="value">${c.relacionamento}</div></div>
          <div class="kpi"><h3>Margem Operacional</h3><div class="value">${Number(c.margem_operacional).toFixed(2)}</div></div>
          <div class="kpi"><h3>Índice de capitalização</h3><div class="value">${Number(c.indice_capitalizacao).toFixed(2)}</div></div>
        </div>

        <div class="desc-box">
          <h3 style="margin:0 0 6px 0">Descrição</h3>
          <ul><li>${c.descricao}</li></ul>
        </div>
      </div>
    `;
  }

  async mounted() {
    const c = await Api.getCompanyById(this.id);
    const canvas = document.getElementById("bars");
    makeBars(canvas, [
      { label: "Despesas", data: c.series.despesas, color: "#ef4444" },
      { label: "Recebimentos", data: c.series.recebimentos, color: "#3b82f6" },
      { label: "Investimentos", data: c.series.investimentos, color: "#22c55e" },
      { label: "Créditos", data: c.series.creditos, color: "#eab308" }
    ]);
  }
}
