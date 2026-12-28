# Aula 08 — orquestração

Este arquivo diz **como** a aula 08 é montada. Ele não tem conteúdo.

As fontes desta aula são [`artigos.md`](artigos.md) e os livros da ementa. A pasta `docs/` está vazia de
propósito: o professor pediu só os slides. Se um dia houver texto em `docs/`, vale `docs/`.

Regras gerais do repositório (slides, design system, armadilhas do Slidev, estrutura de
`referencias/`): [`AGENTS.md`](../../AGENTS.md) da raiz.

## Alvos

| | |
|---|---|
| Deck | `aulas/aula-08-memoria-avaliacao.md` |
| Imagens | `aulas/public/aula-08-*` |
| Artigos | [`artigos.md`](artigos.md) e os PDFs desta pasta |
| Estudo de caso | [`estudo-de-caso.md`](estudo-de-caso.md) → `estudo-de-caso.docx` |
| Notas do professor | `estudo-de-caso-notas-do-professor.md` (só na máquina local, fora do git) |

## Ordem de leitura

1. [`artigos.md`](artigos.md)
2. O mapa dos livros: [`docs/referencias-ementa/index.md`](../../docs/referencias-ementa/index.md), e depois as páginas indicadas
3. [`estudo-de-caso.md`](estudo-de-caso.md)

## Roteiro da aula

| # | Bloco | Fonte | Layout / componentes | Observação |
|---|---|---|---|---|
| 1 | Abertura e retomada | aula 07 | `capa`, `roteiro`, `pergunta` | Não repetir a teoria da aula 07 |
| 2 | Da queixa ao desempenho | Reid 2006, Minett 2008, van Boxtel 2000, Tannenbaum 2012, Magalhães 2010; transcrição de Nuremberg (Avalon) | `secao`, `Termo`, `Grade`, `figura`, `pergunta` | Caso histórico: Rudolf Hess |
| 3 | Livre, com pista e reconhecimento | Buschke 1984, Grober 1987 e 1988, Loring 2023, Putcha 2019; Neuropsicologia clínica, cap. 1 | `secao`, SVG, `Comparacao`, `Cerebro`, `pergunta` | |
| 4 | O RAVLT | Malloy-Diniz 2007, Cotta 2011, de Paula 2012; Aplicações clínicas | `secao`, SVG, tabela, `pergunta` | Só esboço; `[preencher]` depende do manual |
| 5 | Ler o padrão | Cotta 2011 e 2012, Loring 2023 | `secao`, SVG, `Nota`, `pergunta` | Números inventados, ditos como tais |
| 6 | O pedido do juiz e o caso | Neuropsicologia forense, caps. 3, 7 e 22; Lei 13.146/2015 | `secao`, `Grade`, `caso`, `fecho` | Sem gabarito no deck nem nas notas |

## Como montar

1. Ler as fontes acima. O que faltar fica como `[preencher: …]`.
2. Seguir o roteiro, bloco a bloco, no deck.
3. Não reproduzir listas de palavras, folhas de resposta nem tabelas normativas do teste.
4. Mudou o caso? `node scripts/caso-docx.mjs 08` refaz o Word.
5. Rodar `npm run lint` e conferir com `npm run dev -- 08`.

## Regras de fonte

- Todo material de terceiros é citado com a fonte.
- Material com direitos autorais só vai para o GitHub **criptografado**: as regras estão em
  [`AGENTS.md`](../../AGENTS.md#material-com-direitos-autorais).
