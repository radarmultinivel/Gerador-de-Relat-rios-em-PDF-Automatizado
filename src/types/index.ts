// Desenvolvido por L. A. Leandro - Sao Jose dos Campos - SP - 19/05/2026
export interface KPI {
  rotulo: string;
  valor: string;
  variacao: number;
}

export interface Tabela {
  cabecalho: string[];
  linhas: string[][];
}

export interface DadosRelatorio {
  titulo: string;
  empresa: string;
  data: string;
  kpis: KPI[];
  tabela: Tabela;
  confidencialidade?: string;
}


