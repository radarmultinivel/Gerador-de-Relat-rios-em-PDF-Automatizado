// Desenvolvido por L. A. Leandro - Sao Jose dos Campos - SP - 19/05/2026
export function gerarTemplateHTML(dados: {
  titulo: string;
  empresa: string;
  data: string;
  kpis: { rotulo: string; valor: string; variacao: number }[];
  cabecalho: string[];
  linhas: string[][];
  confidencialidade: string;
}): string {
  const kpisHTML = dados.kpis
    .map(
      (kpi) => `
      <div class="kpi-card">
        <div class="kpi-label">${kpi.rotulo}</div>
        <div class="kpi-value">${kpi.valor}</div>
        <div class="kpi-variacao ${kpi.variacao >= 0 ? 'positivo' : 'negativo'}">
          ${kpi.variacao >= 0 ? '▲' : '▼'} ${Math.abs(kpi.variacao).toFixed(1)}%
        </div>
      </div>`
    )
    .join('');

  const headerCells = dados.cabecalho
    .map((h) => `<th>${h}</th>`)
    .join('');

  const bodyRows = dados.linhas
    .map(
      (linha, i) =>
        `<tr class="${i % 2 === 0 ? 'par' : 'impar'}">${linha
          .map((celula) => `<td>${celula}</td>`)
          .join('')}</tr>`
    )
    .join('');

  const dataFormatada = new Date(dados.data).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<style>
  @page {
    size: A4;
    margin: 25mm 20mm 30mm 20mm;
    @bottom-center {
      content: "Página " counter(page) " de " counter(pages);
      font-family: 'Segoe UI', Arial, sans-serif;
      font-size: 9pt;
      color: #6b7280;
    }
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
    font-size: 10pt;
    line-height: 1.6;
    color: #1f2937;
    background: #ffffff;
  }

  .header-banner {
    background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 50%, #1e3a5f 100%);
    color: #ffffff;
    padding: 28px 32px;
    border-radius: 6px;
    margin-bottom: 24px;
    page-break-inside: avoid;
  }

  .header-banner h1 {
    font-size: 20pt;
    font-weight: 700;
    letter-spacing: 0.3px;
    margin-bottom: 4px;
  }

  .header-banner .meta {
    display: flex;
    justify-content: space-between;
    font-size: 9pt;
    opacity: 0.85;
    margin-top: 8px;
  }

  .kpi-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 14px;
    margin-bottom: 28px;
    page-break-inside: avoid;
  }

  .kpi-card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-left: 4px solid #2d5a87;
    border-radius: 6px;
    padding: 16px;
    page-break-inside: avoid;
  }

  .kpi-label {
    font-size: 8pt;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #6b7280;
    margin-bottom: 4px;
  }

  .kpi-value {
    font-size: 16pt;
    font-weight: 700;
    color: #1e3a5f;
  }

  .kpi-variacao {
    font-size: 9pt;
    font-weight: 600;
    margin-top: 4px;
  }

  .kpi-variacao.positivo { color: #059669; }
  .kpi-variacao.negativo { color: #dc2626; }

  .tabela-container {
    margin-bottom: 20px;
    page-break-inside: auto;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 9.5pt;
  }

  thead th {
    background: #1e3a5f;
    color: #ffffff;
    font-weight: 600;
    text-align: left;
    padding: 10px 12px;
    font-size: 9pt;
    text-transform: uppercase;
    letter-spacing: 0.4px;
  }

  thead th:first-child { border-radius: 4px 0 0 0; }
  thead th:last-child { border-radius: 0 4px 0 0; }

  tbody td {
    padding: 9px 12px;
    border-bottom: 1px solid #e5e7eb;
  }

  tbody tr.par { background: #ffffff; }
  tbody tr.impar { background: #f1f5f9; }

  tbody tr:hover { background: #e2e8f0; }

  tbody tr {
    page-break-inside: avoid;
  }

  .footer-note {
    margin-top: 32px;
    padding-top: 12px;
    border-top: 1px solid #d1d5db;
    font-size: 8pt;
    color: #9ca3af;
    text-align: center;
    page-break-inside: avoid;
  }

  @media print {
    body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  }
</style>
</head>
<body>

<div class="header-banner">
  <h1>${dados.titulo}</h1>
  <div class="meta">
    <span>${dados.empresa}</span>
    <span>${dataFormatada}</span>
  </div>
</div>

<div class="kpi-grid">
  ${kpisHTML}
</div>

<div class="tabela-container">
  <table>
    <thead><tr>${headerCells}</tr></thead>
    <tbody>${bodyRows}</tbody>
  </table>
</div>

<div class="footer-note">
  ${dados.confidencialidade}
</div>

</body>
</html>`;
}
