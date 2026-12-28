# Aula 11 — orquestração

Este arquivo diz **como** a aula 11 é montada. Ele não tem conteúdo. As fontes desta aula são
[`artigos.md`](artigos.md) e os livros da ementa; `docs/` está vazio de propósito, porque o professor
pediu só os slides. Se ele escrever em `docs/`, vale `docs/`.

Regras gerais do repositório (slides, design system, armadilhas do Slidev, estrutura de
`referencias/`): [`AGENTS.md`](../../AGENTS.md) da raiz.

## Alvos

| | |
|---|---|
| Deck | `aulas/aula-11-funcoes-executivas-fundamentos.md` |
| Artigos | [`artigos.md`](artigos.md) e os PDFs desta pasta |
| Livros | [`docs/referencias-ementa/index.md`](../../docs/referencias-ementa/index.md) |
| Imagens | `aulas/public/aula-11-*` |

## Ordem de leitura

1. [`artigos.md`](artigos.md)
2. *Neuropsicologia hoje*, cap. 7 (PDF 129-136) e cap. 19 (PDF 347-350)
3. *Neuropsicologia forense*, cap. 12 (PDF 117-122)
4. *Neuropsicologia clínica*, cap. 1 (PDF 34-36), e *Aplicações clínicas*, cap. 17 (PDF 278-281)

## Roteiro da aula

| # | Bloco | Fonte | Layout / componentes | Observação |
|---|---|---|---|---|
| 1 | Abertura | | `capa`, `roteiro` | |
| 2 | Além do piloto automático | Norman e Shallice; Shallice 1982; Diamond; Hoje cap. 4 e 7; Forense cap. 12 | `secao`, `Termo`, `Grade`, `Cerebro`, `LinhaDoTempo`, `pergunta` | O exemplo de abertura volta na parte 4 |
| 3 | Uma função ou várias | Miyake; Friedman e Miyake; Diamond; Stroop | `secao`, SVG próprios, `Termo`, tabela, `pergunta` | Demonstração criada para a aula; o FDT fica para a aula 12 |
| 4 | Funções quentes e frias | Zelazo e Carlson; Mischel; Shoda; Watts; Sperber; Kidd | `secao`, tabela, `LinhaDoTempo`, SVG, `pergunta` | O marshmallow entra sempre com as replicações |
| 5 | Córtex pré-frontal e circuitos | Alexander; Cummings; Eslinger e Damasio; Shallice e Burgess; Alvarez e Emory; Macmillan e Lena; Tervo-Clemmens; Maldonado | `secao`, `Cerebro`, `Relacao`, `figura`, `caso`, `Comparacao`, `pergunta` | A história de Gage está na aula 02 |
| 6 | Fecho | | `fecho` | Avaliação e estudo de caso: aula 12 |

## Como montar

1. Ler as fontes na ordem acima. Se faltar algo, deixar `[preencher: …]`.
2. Editar o deck `aulas/aula-11-funcoes-executivas-fundamentos.md`.
3. Rodar `npm run lint` e conferir com `npm run dev -- 11`.

## Regras de fonte

- Todo material de terceiros é citado com a fonte.
- Material com direitos autorais só vai para o GitHub **criptografado**: as regras estão em
  [`AGENTS.md`](../../AGENTS.md#material-com-direitos-autorais).
