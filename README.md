# RELATORIO PDF AUTOMATIZADO - PRINT ENGINE

**Desenvolvido por L. A. Leandro - Sao Jose dos Campos - SP - 19/05/2026**

Motor de renderizacao de relatorios corporativos que converte arquivos JSON em PDFs profissionais prontos para impressao ou envio executivo. O sistema processa dados estruturados, injeta em template HTML com CSS de impressao e exporta PDF perfeitamente formatado via Puppeteer.

---

## OBJETIVO

Criar uma ferramenta de linha de comando que automatize a geracao de relatorios gerenciais em PDF a partir de dados brutos JSON. Eliminar o trabalho manual de formatacao de relatorios recorrentes, garantindo padronizacao visual, quebra de pagina controlada e design corporativo.

---

## REQUISITOS

### Funcionais

-   RF01 - Ler arquivo JSON contendo metadados (titulo, empresa, data), KPIs e tabela de dados
-   RF02 - Validar estrutura do JSON com mensagens de erro claras para campos ausentes ou tipos incorretos
-   RF03 - Compilar template HTML com CSS de impressao profissional
-   RF04 - Renderizar HTML para PDF utilizando motor grafico headless (Chromium)
-   RF05 - Exibir cabecalho corporativo com gradiente, nome da empresa e data
-   RF06 - Exibir cards de KPI com indicador de variacao positiva/negativa
-   RF07 - Exibir tabela de dados com linhas alternadas (zebra striping)
-   RF08 - Controlar quebra de pagina com CSS (@page, page-break-inside)
-   RF09 - Exibir numeracao automatica de paginas (contador CSS)
-   RF10 - Exibir rodape com nota de confidencialidade personalizavel
-   RF11 - Suportar argumentos CLI --entrada (obrigatorio) e --saida (opcional)

### Nao Funcionais

-   RNF01 - Escrito em TypeScript puro, sem dependencia de framework web
-   RNF02 - PDF deve ser gerado em no maximo 30 segundos para arquivos de ate 500 linhas
-   RNF03 - Deve funcionar em Windows, Linux e macOS
-   RNF04 - Nao deve exigir instalacao manual do Chromium (Puppeteer baixa automaticamente)
-   RNF05 - Testes unitarios devem cobrir validacao de JSON e compilacao de HTML

---

## ESPECIFICACOES TECNICAS

### Arquitetura do Sistema

```
+---------------------+      +---------------------+      +---------------------+
|   dados.json        | ---> |   dataParser.ts     | ---> |   htmlCompiler.ts   |
| (entrada JSON)      |      | (validacao parsing) |      | (injecao template)  |
+---------------------+      +---------------------+      +---------------------+
                                                                    |
                                                                    v
+---------------------+      +---------------------+      +---------------------+
| relatorio.pdf       | <--- |   pdfGenerator.ts   | <--- | reportTemplate.ts   |
| (saida)             |      | (Puppeteer headless) |      | (HTML + CSS @page)  |
+---------------------+      +---------------------+      +---------------------+
```

### Fluxograma de Dados

```
INICIO
  |
  v
[CLI: node dist/index.js --entrada data/dados.json]
  |
  v
[dataParser.lerEValidarJSON()]
  |  Valida: arquivo existe, JSON valido,
  |  campos obrigatorios, tipos corretos
  |
  v
[htmlCompiler.compilarHTML()]
  |  Gera string HTML completa com CSS,
  |  verifica sanity check dos marcadores
  |
  v
[pdfGenerator.gerarPDF()]
  |  Puppeteer: lanca Chromium headless,
  |  renderiza pagina, gera buffer PDF
  |
  v
[Salva arquivo .pdf em disco]
  |
  v
[Retorna: caminho do PDF + metadados]
  |
  v
FIM
```

### Estrutura de Diretorios

```
/
|-- src/
|   |-- index.ts                  (ponto de entrada CLI)
|   |-- types/
|   |   |-- index.ts              (interfaces KPI, Tabela, DadosRelatorio)
|   |-- services/
|   |   |-- dataParser.ts         (leitura e validacao do JSON)
|   |   |-- htmlCompiler.ts       (compilacao do template com sanity check)
|   |   |-- pdfGenerator.ts       (geracao PDF via Puppeteer)
|   |-- templates/
|   |   |-- reportTemplate.ts     (template HTML com CSS de impressao)
|-- data/
|   |-- dados.json                (arquivo de exemplo com dados brutos)
|-- tests/
|   |-- dataParser.test.ts        (testes de validacao do JSON)
|   |-- htmlCompiler.test.ts      (testes do compilador HTML)
|   |-- pdfGenerator.test.ts      (testes de pipeline de geracao)
|-- node_modules/                 (dependencias - npm install)
|-- dist/                         (codigo compilado - npm run build)
|-- output/                       (PDFs gerados)
|-- package.json
|-- tsconfig.json
|-- vitest.config.ts
|-- .gitignore
|-- README.md
```

---

## STACK E TECNOLOGIAS

| Tecnologia   | Versao | Finalidade                             |
|-------------|--------|----------------------------------------|
| Node.js     | 18+    | Ambiente de execucao JavaScript        |
| TypeScript  | 5.7+   | Linguagem com tipagem estatica         |
| Puppeteer   | 24+    | Automacao de Chromium para gerar PDF   |
| Chromium    | 130+   | Motor de renderizacao HTML/CSS/JS     |
| Vitest      | 3+     | Framework de testes unitarios          |
| tsx         | 4+     | Execucao TypeScript em desenvolvimento |

### Dependencias (producao)

-   **puppeteer** (^24.0.0): Biblioteca que controla navegador Chromium headless para converter HTML em PDF. Substitui a necessidade de wkhtmltopdf ou WeasyPrint, permitindo uso de CSS moderno (Grid, Flexbox, @page) e garantindo fidelidade na renderizacao.

### Dependencias (desenvolvimento)

-   **typescript** (^5.7.0): Compilador TypeScript.
-   **vitest** (^3.0.0): Runner de testes compativel com TypeScript nativo.
-   **tsx** (^4.19.0): Execucao TypeScript em tempo real sem pre-compilacao.
-   **@types/node** (^22.0.0): Tipos do Node.js para TypeScript.

---

## INSTALACAO

### Pre-requisitos

1.  Node.js 18.0 ou superior (recomendado 20 LTS)
2.  npm 9.0 ou superior (acompanha Node.js)
3.  Git para clonar o repositorio
4.  Conexao com internet (primeira execucao baixa Chromium ~150MB)

### Passo a Passo

```bash
# 1. Clonar o repositorio
git clone <url-do-repositorio>
cd Gerador-de-Relat-rios-em-PDF-Automatizado

# 2. Instalar dependencias do Node.js
npm install

# 3. Compilar o codigo TypeScript
npm run build

# 4. (Opcional) Verificar instalacao
node dist/index.js --help
```

### Verificacao

```bash
# Executar testes para confirmar que tudo esta funcionando
npm test

# Saida esperada:
# Tests  21 passed (21)
# Test Files  3 passed (3)
```

---

## MANUAL DO USUARIO

### Formato do Arquivo JSON de Entrada

```json
{
  "//": "Desenvolvido por L. A. Leandro - Sao Jose dos Campos - SP - 19/05/2026",
  "titulo": "Titulo do Relatorio",
  "empresa": "Nome da Empresa Ltda",
  "data": "2026-05-19",
  "kpis": [
    {
      "rotulo": "Nome do Indicador",
      "valor": "R$ 1.000.000,00",
      "variacao": 12.5
    }
  ],
  "tabela": {
    "cabecalho": ["Coluna 1", "Coluna 2", "Coluna 3"],
    "linhas": [
      ["Linha A", "Valor A", "Resultado A"],
      ["Linha B", "Valor B", "Resultado B"]
    ]
  },
  "confidencialidade": "Documento confidencial - uso interno."
}
```

### Campos Obrigatorios

| Campo                     | Tipo    | Descricao                                           |
|---------------------------|---------|-----------------------------------------------------|
| titulo                    | string  | Titulo principal do relatorio                       |
| empresa                   | string  | Nome da empresa                                     |
| data                      | string  | Data no formato ISO 8601 (YYYY-MM-DD)               |
| kpis                      | array   | Lista de indicadores-chave de desempenho            |
| kpis[].rotulo             | string  | Nome do indicador                                   |
| kpis[].valor              | string  | Valor formatado (R$, %, numeros)                    |
| kpis[].variacao           | number  | Variacao percentual (positivo ou negativo)          |
| tabela                    | object  | Objeto contendo estrutura da tabela                 |
| tabela.cabecalho          | array   | Array de strings com nomes das colunas              |
| tabela.linhas             | array   | Array de arrays com valores das linhas              |
| confidencialidade         | string  | (opcional) Nota de confidencialidade no rodape       |

### Comandos CLI

```bash
# Uso basico (saida padrao em output/)
node dist/index.js --entrada ./data/dados.json

# Especificar caminho de saida
node dist/index.js --entrada ./data/dados.json --saida ./output/meu_relatorio.pdf

# Usando npm script (pre-compila e executa)
npm run generate

# Modo desenvolvimento (sem pre-compilar)
npm run dev -- --entrada ./data/dados.json
```

### Exemplo de saida

```
Lendo dados: ./data/dados.json
Relatorio gerado com sucesso: C:\projeto\output\relatorio_empresa_2026-05-19.pdf
Paginas: 1 | Titulo: Relatorio Mensal de Desempenho Comercial
```

### Onde encontrar o PDF

Por padrao, o PDF e salvo na pasta **output/** com o nome:
```
relatorio_{empresa_sem_espacos}_{data}.pdf
```

### Solucao de Problemas

**Erro: "Arquivo nao encontrado"**
- Verifique se o caminho do JSON esta correto
- Use caminho absoluto se necessario

**Erro: "JSON mal formatado"**
- Valide o JSON em https://jsonlint.com
- Verifique virgulas, aspas e colchetes

**Erro relacionado ao Chromium**
- Execute `npx puppeteer browsers install`
- Verifique firewall/proxy que bloqueie download

---

## TESTES

### Cobertura

| Suite                | Testes | Descricao                                      |
|----------------------|--------|------------------------------------------------|
| dataParser.test.ts   | 7      | Validacao de JSON valido, invalido, campos     |
| htmlCompiler.test.ts | 10     | Compilacao HTML, tags, dados injetados, CSS    |
| pdfGenerator.test.ts | 4      | Pipeline de geracao, estrutura do HTML final   |

### Executar testes

```bash
# Todos os testes (modo run)
npm test

# Modo watch (re-executa automaticamente)
npm run test:watch

# Lint (verificacao de tipos)
npm run lint
```

---

## LICENCA

Distribuido sob licenca MIT.
