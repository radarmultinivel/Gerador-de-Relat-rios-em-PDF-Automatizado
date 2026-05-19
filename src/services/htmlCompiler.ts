// Desenvolvido por L. A. Leandro - Sao Jose dos Campos - SP - 19/05/2026
import { DadosRelatorio } from '../types/index.js';
import { gerarTemplateHTML } from '../templates/reportTemplate.js';

export function compilarHTML(dados: DadosRelatorio): string {
  const html = gerarTemplateHTML({
    titulo: dados.titulo,
    empresa: dados.empresa,
    data: dados.data,
    kpis: dados.kpis,
    cabecalho: dados.tabela.cabecalho,
    linhas: dados.tabela.linhas,
    confidencialidade: dados.confidencialidade ?? 'Documento confidencial. Proibida a distribuição não autorizada.',
  });

  const marcadores = [
    '<!DOCTYPE html>',
    dados.titulo,
    dados.empresa,
    'kpi-card',
    '</table>',
  ];

  for (const marcador of marcadores) {
    if (!html.includes(marcador)) {
      throw new Error(`Falha na compilação do HTML: elemento "${marcador}" não encontrado no template gerado`);
    }
  }

  return html;
}
