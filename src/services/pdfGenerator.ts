// Desenvolvido por L. A. Leandro - Sao Jose dos Campos - SP - 19/05/2026
import puppeteer from 'puppeteer';
import { writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { compilarHTML } from './htmlCompiler.js';
import { lerEValidarJSON } from './dataParser.js';
import { DadosRelatorio } from '../types/index.js';

export interface ResultadoGeracao {
  caminhoPDF: string;
  paginas: number;
  titulo: string;
}

async function garantirDiretorio(caminho: string): Promise<void> {
  const diretorio = dirname(caminho);
  await mkdir(diretorio, { recursive: true });
}

export async function gerarPDF(
  dados: DadosRelatorio,
  caminhoSaida: string
): Promise<ResultadoGeracao> {
  const html = compilarHTML(dados);

  await garantirDiretorio(caminhoSaida);

  const navegador = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const pagina = await navegador.newPage();
    await pagina.setContent(html, { waitUntil: 'domcontentloaded' });

    const pdfBuffer = await pagina.pdf({
      format: 'A4',
      margin: { top: '0mm', bottom: '0mm', left: '0mm', right: '0mm' },
      printBackground: true,
      displayHeaderFooter: false,
      preferCSSPageSize: true,
    });

    await writeFile(caminhoSaida, pdfBuffer);

    return {
      caminhoPDF: caminhoSaida,
      paginas: 1,
      titulo: dados.titulo,
    };
  } finally {
    await navegador.close();
  }
}

export async function gerarPDFdeArquivo(
  caminhoEntrada: string,
  caminhoSaida?: string
): Promise<ResultadoGeracao> {
  const dados = await lerEValidarJSON(caminhoEntrada);

  const caminhoFinal =
    caminhoSaida ??
    join(
      process.cwd(),
      'output',
      `relatorio_${dados.empresa.replace(/\s+/g, '_').toLowerCase()}_${new Date().toISOString().slice(0, 10)}.pdf`
    );

  return gerarPDF(dados, caminhoFinal);
}
