// Desenvolvido por L. A. Leandro - Sao Jose dos Campos - SP - 19/05/2026
import { readFile } from 'node:fs/promises';
import { accessSync, constants } from 'node:fs';
import { DadosRelatorio, KPI, Tabela } from '../types/index.js';

export class ErroValidacao extends Error {
  constructor(mensagem: string) {
    super(mensagem);
    this.name = 'ErroValidacao';
  }
}

function validarCampo(valor: unknown, nome: string, tipo: string): void {
  if (valor === undefined || valor === null) {
    throw new ErroValidacao(`Campo obrigatório ausente: "${nome}"`);
  }
  if (tipo === 'array' && !Array.isArray(valor)) {
    throw new ErroValidacao(`Campo "${nome}" deve ser um array`);
  }
  if (tipo === 'object' && (typeof valor !== 'object' || Array.isArray(valor))) {
    throw new ErroValidacao(`Campo "${nome}" deve ser um objeto`);
  }
  if (tipo === 'string' && typeof valor !== 'string') {
    throw new ErroValidacao(`Campo "${nome}" deve ser uma string`);
  }
  if (tipo === 'number' && typeof valor !== 'number') {
    throw new ErroValidacao(`Campo "${nome}" deve ser um número`);
  }
}

function validarEstrutura(dados: Record<string, unknown>): DadosRelatorio {
  validarCampo(dados.titulo, 'titulo', 'string');
  validarCampo(dados.empresa, 'empresa', 'string');
  validarCampo(dados.data, 'data', 'string');
  validarCampo(dados.kpis, 'kpis', 'array');
  validarCampo(dados.tabela, 'tabela', 'object');

  const kpis = dados.kpis as Record<string, unknown>[];
  for (let i = 0; i < kpis.length; i++) {
    const kpi = kpis[i];
    validarCampo(kpi.rotulo, `kpis[${i}].rotulo`, 'string');
    validarCampo(kpi.valor, `kpis[${i}].valor`, 'string');
    validarCampo(kpi.variacao, `kpis[${i}].variacao`, 'number');
  }

  const tabela = dados.tabela as Record<string, unknown>;
  validarCampo(tabela.cabecalho, 'tabela.cabecalho', 'array');
  validarCampo(tabela.linhas, 'tabela.linhas', 'array');

  return {
    titulo: dados.titulo as string,
    empresa: dados.empresa as string,
    data: dados.data as string,
    kpis: kpis as unknown as KPI[],
    tabela: tabela as unknown as Tabela,
    confidencialidade: (dados.confidencialidade as string) || 'Documento confidencial. Proibida a distribuição não autorizada.',
  };
}

export async function lerEValidarJSON(caminho: string): Promise<DadosRelatorio> {
  try {
    accessSync(caminho, constants.R_OK);
  } catch {
    throw new ErroValidacao(`Arquivo não encontrado ou sem permissão de leitura: "${caminho}"`);
  }

  let dadosBrutos: string;
  try {
    dadosBrutos = await readFile(caminho, 'utf-8');
  } catch {
    throw new ErroValidacao(`Erro ao ler o arquivo: "${caminho}"`);
  }

  let dados: Record<string, unknown>;
  try {
    dados = JSON.parse(dadosBrutos) as Record<string, unknown>;
  } catch {
    throw new ErroValidacao(`Arquivo JSON mal formatado: "${caminho}" — não foi possível fazer o parsing`);
  }

  return validarEstrutura(dados);
}
