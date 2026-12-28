# Aula 12 — orquestração

Este arquivo diz **como** a aula 12 é montada. Ele não tem conteúdo. As fontes são
[`artigos.md`](artigos.md) e os livros da ementa. A pasta `docs/` está vazia de propósito: o
professor pediu só os slides.

Regras gerais do repositório (slides, design system, armadilhas do Slidev, estrutura de
`referencias/`): [`AGENTS.md`](../../AGENTS.md) da raiz.

## Alvos

| | |
|---|---|
| Deck | `aulas/aula-12-funcoes-executivas-avaliacao.md` |
| Artigos | [`artigos.md`](artigos.md), com os PDFs abertos na mesma pasta |
| Estudo de caso | `estudo-de-caso.md` → `node scripts/caso-docx.mjs 12` → `estudo-de-caso.docx` |
| Gabarito | `estudo-de-caso-notas-do-professor.md`, fora do git |

## Ordem de leitura

1. [`artigos.md`](artigos.md)
2. Os capítulos 6, 14 e 17 de *Neuropsicologia: aplicações clínicas*, pelo mapa em
   [`docs/referencias-ementa/`](../../docs/referencias-ementa/index.md)
3. `estudo-de-caso.md` e as notas do professor

## Roteiro da aula

Cada linha é um bloco da aula: de onde vem o conteúdo e como ele vira slide. A coluna
"Layout" usa os layouts de `docs/design-system.md`.

| # | Bloco | Fonte | Layout / componentes | Observação |
|---|---|---|---|---|
| 1 | Abertura | plano de ensino | `capa`, `roteiro` | |
| 2 | O teste e a vida | Eslinger 1985, Messimeris 2023, Shallice 1991, livro cap. 17 | `secao`, `pergunta`, `<Comparacao>`, SVG | Retomada curta: EVR, Shallice e Stroop são apresentados na aula 11 |
| 3 | O problema da medida | Miyake 2000, Friedman 2017, Burgess 1998 e 2006, Toplak 2013, livro caps. 6 e 14 | `secao`, SVG, `<Grade>`, `<Termo>` | |
| 4 | O FDT | Stroop 1935, Sedó 2004, Campos 2016, Paiva 2016, de Paula 2017, Cecato 2024 | `secao`, SVG, tabelas | Só exemplos inventados; completar os `[preencher]` com o manual |
| 5 | Do resultado ao plano | Cicerone 2019, Stamenova 2019, Miotto 2009, livro caps. 14 e 17 | `secao`, SVG, `<Grade>` | |
| 6 | Estudo de caso | `estudo-de-caso.md` | `caso` | O gabarito não entra no deck nem nas notas |
| 7 | Fecho | | `fecho` | Aponta para a aula 13 |

## Como montar

1. Ler as fontes na ordem acima. Não inventar conteúdo: o que falta fica como `[preencher: …]`.
2. Seguir o roteiro, bloco a bloco, no deck `aulas/aula-12-funcoes-executivas-avaliacao.md`.
3. Imagens vão em `aulas/public/`; créditos e fontes vêm de `artigos.md`. Os SVGs desta aula são próprios.
4. Rodar `npm run lint` e conferir com `npm run dev -- 12`.

## Regras de fonte

- Todo material de terceiros é citado com a fonte.
- Material com direitos autorais só vai para o GitHub **criptografado**: as regras estão em
  [`AGENTS.md`](../../AGENTS.md#material-com-direitos-autorais).
