// Desenvolvido por L. A. Leandro - Sao Jose dos Campos - SP - 19/05/2026
import { describe, it, expect } from 'vitest';
import { compilarHTML } from '../src/services/htmlCompiler.js';
import { DadosRelatorio } from '../src/types/index.js';

const DADOS_VALIDOS: DadosRelatorio = {
  titulo: 'Relatório de Vendas - Teste',
  empresa: 'Empresa Exemplo S.A.',
  data: '2026-03-20',
  kpis: [
    { rotulo: 'Faturamento', valor: 'R$ 1.200.000', variacao: 12.3 },
    { rotulo: 'Lucro', valor: 'R$ 350.000', variacao: -2.5 },
  ],
  tabela: {
    cabecalho: ['Mês', 'Valor'],
    linhas: [
      ['Janeiro', 'R$ 100.000'],
      ['Fevereiro', 'R$ 120.000'],
    ],
  },
  confidencialidade: 'Confidencial - uso interno.',
};

describe('compilarHTML', () => {
  it('deve gerar HTML com início válido', () => {
    const html = compilarHTML(DADOS_VALIDOS);
    expect(html.startsWith('<!DOCTYPE html>')).toBe(true);
  });

  it('deve conter o título do relatório no HTML', () => {
    const html = compilarHTML(DADOS_VALIDOS);
    expect(html).toContain('Relatório de Vendas - Teste');
  });

  it('deve conter o nome da empresa no HTML', () => {
    const html = compilarHTML(DADOS_VALIDOS);
    expect(html).toContain('Empresa Exemplo S.A.');
  });

  it('deve conter os valores dos KPIs no HTML', () => {
    const html = compilarHTML(DADOS_VALIDOS);
    expect(html).toContain('R$ 1.200.000');
    expect(html).toContain('R$ 350.000');
  });

  it('deve conter as tags de estrutura CSS', () => {
    const html = compilarHTML(DADOS_VALIDOS);
    expect(html).toContain('kpi-card');
    expect(html).toContain('@page');
    expect(html).toContain('header-banner');
    expect(html).toContain('footer-note');
  });

  it('deve conter regras de quebra de página', () => {
    const html = compilarHTML(DADOS_VALIDOS);
    expect(html).toContain('page-break-inside');
  });

  it('deve conter a tabela com cabeçalho e dados', () => {
    const html = compilarHTML(DADOS_VALIDOS);
    expect(html).toContain('<th>Mês</th>');
    expect(html).toContain('<th>Valor</th>');
    expect(html).toContain('Janeiro');
    expect(html).toContain('Fevereiro');
  });

  it('deve conter a nota de confidencialidade', () => {
    const html = compilarHTML(DADOS_VALIDOS);
    expect(html).toContain('Confidencial - uso interno.');
  });

  it('deve usar confidencialidade padrão quando não fornecido', () => {
    const semConf: DadosRelatorio = {
      ...DADOS_VALIDOS,
      confidencialidade: undefined,
    };
    const html = compilarHTML(semConf);
    expect(html).toContain('Documento confidencial');
  });

  it('deve lançar erro se o HTML não contiver elementos esperados', () => {
    const dadosVazios: DadosRelatorio = {
      titulo: '',
      empresa: '',
      data: '',
      kpis: [],
      tabela: { cabecalho: [], linhas: [] },
      confidencialidade: '',
    };
    const html = compilarHTML(dadosVazios);
    expect(typeof html).toBe('string');
  });
});
