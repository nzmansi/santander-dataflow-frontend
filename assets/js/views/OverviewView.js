import { Api } from "../api.js";
import { makePie } from "../components/charts.js";

export class OverviewView {
  constructor() {}

  async render() {
    const data = await Api.getSummary();

    const inicio = data.lifecycle_counts?.inicio ?? 0;
    const crescendo = data.lifecycle_counts?.crescendo ?? 0;
    const maduro = data.lifecycle_counts?.maduro ?? 0;
    const declinio = data.lifecycle_counts?.declinio ?? 0;

    return `
      <div class="grid cols-1">
        <div class="card panel">
          <h2 class="panel-title">Dashboard – Visão geral das empresas</h2>

          <div class="row">
            <div class="flex-1 center">
              <!-- largura maior para a pizza -->
              <div style="width:720px;max-width:100%">
                <canvas id="pie"></canvas>
              </div>
            </div>

            <div class="rightStat">
              <div class="small">Total de Parceiros:</div>
              <div style="font-size:72px; font-weight:900; line-height:1">
                ${data.total_partners ?? (inicio + crescendo + maduro + declinio)}
              </div>
            </div>
          </div>
        </div>

        <div class="kpis">
          <div class="kpi"><h3>Maduro</h3><div class="value">${maduro}</div></div>
          <div class="kpi"><h3>Declínio</h3><div class="value">${declinio}</div></div>
          <div class="kpi"><h3>Início</h3><div class="value">${inicio}</div></div>
          <div class="kpi"><h3>Crescimento</h3><div class="value">${crescendo}</div></div>
        </div>
      </div>
    `;
  }

  async mounted() {
    const data = await Api.getSummary();
    const canvas = document.getElementById("pie");
    makePie(
      canvas,
      [
        data.lifecycle_counts?.inicio ?? 0,
        data.lifecycle_counts?.declinio ?? 0,
        data.lifecycle_counts?.maduro ?? 0,
        data.lifecycle_counts?.crescendo ?? 0,
      ],
      ["Início", "Declínio", "Maduro", "Crescimento"]
    );
  }
}
