function getChart() {
  const C = (typeof window !== "undefined" && window.Chart) || null;
  if (!C) console.error("[charts] Chart.js não encontrado");
  return C;
}

/**
 * Plugin para aumentar a distância entre a LEGENDA (position:left)
 * e a área do gráfico. Ele “reserva” pixels extras após a legenda,
 * criando um vão visual entre a legenda e a pizza.
 */
const legendSpacer = {
  id: "legendSpacer",
  beforeInit(chart, _args, opts) {
    const legend = chart.legend;
    if (!legend || typeof legend.fit !== "function") return;
    const fit = legend.fit.bind(legend);
    legend.fit = function () {
      fit();
      // adiciona largura extra do lado da legenda (left/right)
      const margin = Number(opts?.margin ?? 40); // ajuste fino: 40px de gap
      this.width += margin;
    };
  },
};

// PIE — legenda à esquerda, verticalmente centralizada, maior e com gap extra
export function makePie(canvasEl, data, labels) {
  const Chart = getChart();
  if (!Chart || !canvasEl) return;

  const ctx = canvasEl.getContext("2d");

  const colorMap = {
    "Início": "#3b82f6",
    "Declínio": "#ef4444",
    "Maduro": "#22c55e",
    "Crescimento": "#eab308",
  };
  const bg = labels.map((l) => colorMap[l] || "#9ca3af");

  // fonte da legenda proporcional ao tamanho do canvas
  const w = canvasEl.clientWidth || 720;
  const legendFontSize = Math.max(16, Math.min(22, Math.round(w * 0.022)));

  return new Chart(ctx, {
    type: "pie",
    data: {
      labels,
      datasets: [
        {
          data,
          backgroundColor: bg,
          borderWidth: 0,
          hoverOffset: 40, // relevo maior no hover
        },
      ],
    },
    options: {
      responsive: true,
      aspectRatio: 1,
      layout: { padding: { top: 24, right: 24, bottom: 24, left: 24 } },
      plugins: {
        // configurações do nosso plugin: quanto maior, mais distante do gráfico
        legendSpacer: { margin: 48 }, // ← se quiser mais/menos, mude aqui
        legend: {
          display: true,
          position: "left",
          align: "center",          // centraliza verticalmente
          labels: {
            usePointStyle: true,
            pointStyle: "rectRounded",
            boxWidth: 20,
            padding: 16,
            textAlign: "left",      // alinhado à esquerda
            font: () => ({ size: legendFontSize, weight: "600" }),
            color: "#111827",
          },
        },
        tooltip: {
          callbacks: { label: (c) => `${c.label}: ${c.parsed}` },
        },
      },
    },
    plugins: [legendSpacer],
  });
}

// BARRAS
export function makeBars(canvasEl, series) {
  const Chart = getChart();
  if (!Chart || !canvasEl) return;

  const ctx = canvasEl.getContext("2d");

  return new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"],
      datasets: series.map((s) => ({
        label: s.label,
        data: s.data,
        backgroundColor: s.color,
        borderWidth: 0,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 2.2,
      scales: {
        y: {
          beginAtZero: true,
          ticks: { callback: (v) => `R$${Intl.NumberFormat("pt-BR").format(v)}` },
        },
      },
      plugins: { legend: { position: "bottom" } },
    },
  });
}
