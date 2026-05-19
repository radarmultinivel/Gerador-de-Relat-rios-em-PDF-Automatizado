// Desenvolvido por L. A. Leandro - Sao Jose dos Campos - SP - 19/05/2026
import { describe, it, expect } from 'vitest';
import { compilarHTML } from '../src/services/htmlCompiler.js';
import { DadosRelatorio } from '../src/types/index.js';

const DADOS: DadosRelatorio = {
  titulo: 'Teste PDF',
  empresa: 'Empresa Teste',
  data: '2026-05-19',
  kpis: [
    { rotulo: 'KPI 1', valor: '100', variacao: 5.0 },
  ],
  tabela: {
    cabecalho: ['Coluna A', 'Coluna B'],
    linhas: [['A1', 'B1'], ['A2', 'B2']],
  },
};

describe('Pipeline de geração (integração parcial)', () => {
  it('deve compilar HTML a partir de dados válidos para PDF', () => {
    const html = compilarHTML(DADOS);
    expect(html).toContain('<!DOCTYPE html>');
    expect(html).toContain('100');
    expect(html).toContain('A1');
    expect(html).toContain('B2');
    expect(html.length).toBeGreaterThan(500);
  });

  it('deve gerar HTML com regras de impressão CSS', () => {
    const html = compilarHTML(DADOS);
    expect(html).toContain('@page');
    expect(html).toContain('size: A4');
    expect(html).toContain('counter(page)');
    expect(html).toContain('print-color-adjust: exact');
  });

  it('deve conter estrutura de grade de KPIs', () => {
    const html = compilarHTML(DADOS);
    expect(html).toContain('kpi-grid');
    expect(html).toContain('kpi-card');
    expect(html).toContain('kpi-label');
    expect(html).toContain('kpi-value');
    expect(html).toContain('kpi-variacao');
  });

  it('deve conter estrutura de tabela com zebra striping', () => {
    const html = compilarHTML(DADOS);
    expect(html).toContain('tabela-container');
    expect(html).toContain('<thead>');
    expect(html).toContain('<tbody>');
  });
});
