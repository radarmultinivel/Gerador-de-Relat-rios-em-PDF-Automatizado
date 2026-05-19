#!/usr/bin/env node
// Desenvolvido por L. A. Leandro - Sao Jose dos Campos - SP - 19/05/2026

import { gerarPDFdeArquivo } from './services/pdfGenerator.js';

async function main(): Promise<void> {
  const args = process.argv.slice(2);

  const indiceEntrada = args.indexOf('--entrada');
  const indiceSaida = args.indexOf('--saida');

  const caminhoEntrada =
    indiceEntrada !== -1 && args[indiceEntrada + 1]
      ? args[indiceEntrada + 1]
      : null;

  const caminhoSaida =
    indiceSaida !== -1 && args[indiceSaida + 1]
      ? args[indiceSaida + 1]
      : undefined;

  if (!caminhoEntrada) {
    console.error(`
Print Engine - Gerador de Relatórios PDF
==========================================
Uso: print-engine --entrada <caminho-do-json> [--saida <caminho-do-pdf>]

Argumentos:
  --entrada   (obrigatório) Caminho para o arquivo JSON de dados
  --saida     (opcional)    Caminho de saída para o PDF gerado

Exemplo:
  print-engine --entrada ./data/dados.json --saida ./output/relatorio.pdf
    `);
    process.exit(1);
  }

  console.log(`Lendo dados: ${caminhoEntrada}`);
  const resultado = await gerarPDFdeArquivo(caminhoEntrada, caminhoSaida);
  console.log(`Relatorio gerado com sucesso: ${resultado.caminhoPDF}`);
  console.log(`Paginas: ${resultado.paginas} | Titulo: ${resultado.titulo}`);
}

main().catch((erro: Error) => {
  console.error(`Erro: ${erro.message}`);
  process.exit(1);
});
