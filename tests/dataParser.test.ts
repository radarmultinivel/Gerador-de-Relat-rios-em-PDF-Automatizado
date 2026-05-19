// Desenvolvido por L. A. Leandro - Sao Jose dos Campos - SP - 19/05/2026
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { lerEValidarJSON, ErroValidacao } from '../src/services/dataParser.js';
import { writeFile, unlink, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const DIR_TEMP = join(tmpdir(), 'print-engine-test-' + Date.now());

const JSON_VALIDO = {
  titulo: 'Relatório de Teste',
  empresa: 'Empresa Teste Ltda',
  data: '2026-01-15',
  kpis: [
    { rotulo: 'Faturamento', valor: 'R$ 500.000', variacao: 10.5 },
  ],
  tabela: {
    cabecalho: ['Mês', 'Valor'],
    linhas: [['Janeiro', 'R$ 50.000']],
  },
};

async function criarJSON(
  nome: string,
  conteudo: unknown
): Promise<string> {
  const caminho = join(DIR_TEMP, nome);
  await writeFile(caminho, JSON.stringify(conteudo, null, 2), 'utf-8');
  return caminho;
}

beforeEach(async () => {
  await mkdir(DIR_TEMP, { recursive: true });
});

afterEach(async () => {
  try {
    await unlink(join(DIR_TEMP, 'valido.json'));
  } catch {}
  try {
    await unlink(join(DIR_TEMP, 'corrompido.json'));
  } catch {}
  try {
    await unlink(join(DIR_TEMP, 'incompleto.json'));
  } catch {}
  try {
    await unlink(join(DIR_TEMP, 'kpi_invalido.json'));
  } catch {}
  try {
    await unlink(join(DIR_TEMP, 'tabela_invalida.json'));
  } catch {}
});

describe('lerEValidarJSON', () => {
  it('deve ler e validar um JSON correto com sucesso', async () => {
    const caminho = await criarJSON('valido.json', JSON_VALIDO);
    const resultado = await lerEValidarJSON(caminho);
    expect(resultado.titulo).toBe('Relatório de Teste');
    expect(resultado.empresa).toBe('Empresa Teste Ltda');
    expect(resultado.kpis).toHaveLength(1);
    expect(resultado.kpis[0].rotulo).toBe('Faturamento');
    expect(resultado.kpis[0].variacao).toBe(10.5);
    expect(resultado.tabela.cabecalho).toEqual(['Mês', 'Valor']);
    expect(resultado.tabela.linhas).toEqual([['Janeiro', 'R$ 50.000']]);
    expect(resultado.confidencialidade).toBeDefined();
  });

  it('deve lançar ErroValidacao para arquivo inexistente', async () => {
    await expect(
      lerEValidarJSON(join(DIR_TEMP, 'inexistente.json'))
    ).rejects.toThrow(ErroValidacao);
  });

  it('deve lançar ErroValidacao para JSON mal formatado', async () => {
    const caminho = join(DIR_TEMP, 'corrompido.json');
    await writeFile(caminho, '{ isto nao eh json valido ', 'utf-8');
    await expect(lerEValidarJSON(caminho)).rejects.toThrow(ErroValidacao);
  });

  it('deve lançar ErroValidacao para JSON com campos obrigatórios ausentes', async () => {
    const incompleto = { titulo: 'Apenas titulo' };
    const caminho = await criarJSON('incompleto.json', incompleto);
    await expect(lerEValidarJSON(caminho)).rejects.toThrow(ErroValidacao);
  });

  it('deve lançar ErroValidacao quando falta campo kpis', async () => {
    const semKpis = {
      titulo: 'Teste',
      empresa: 'Teste',
      data: '2026-01-01',
      tabela: { cabecalho: ['A'], linhas: [['B']] },
    };
    const caminho = await criarJSON('incompleto.json', semKpis);
    await expect(lerEValidarJSON(caminho)).rejects.toThrow(/kpis/);
  });

  it('deve lançar ErroValidacao para KPI com variacao não numérica', async () => {
    const invalido = {
      ...JSON_VALIDO,
      kpis: [{ rotulo: 'Teste', valor: 'R$ 100', variacao: 'dez' }],
    };
    const caminho = await criarJSON('kpi_invalido.json', invalido);
    await expect(lerEValidarJSON(caminho)).rejects.toThrow(ErroValidacao);
  });

  it('deve lançar ErroValidacao para tabela sem linhas', async () => {
    const invalido = {
      ...JSON_VALIDO,
      tabela: { cabecalho: ['A'] },
    };
    const caminho = await criarJSON('tabela_invalida.json', invalido);
    await expect(lerEValidarJSON(caminho)).rejects.toThrow(ErroValidacao);
  });
});
