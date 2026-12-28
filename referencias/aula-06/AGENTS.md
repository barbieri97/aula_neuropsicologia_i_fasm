# Aula 06 — orquestração

Este arquivo diz **como** a aula 06 é montada. Ele não tem conteúdo de aula.

As fontes desta aula são [`artigos.md`](artigos.md) e os livros da ementa
([`docs/referencias-ementa/index.md`](../../docs/referencias-ementa/index.md)). A pasta `docs/` está
vazia de propósito: o professor pediu só os slides. Se ele escrever algo lá, passa a valer `docs/`.

Regras gerais do repositório (slides, design system, armadilhas do Slidev, estrutura de
`referencias/`): [`AGENTS.md`](../../AGENTS.md) da raiz.

## Alvos

| | |
|---|---|
| Deck | `aulas/aula-06-atencao-avaliacao.md` |
| Imagens | `aulas/public/aula-06-*.svg`, todas próprias |
| Artigos | [`artigos.md`](artigos.md) e os PDFs desta pasta |
| Estudo de caso | `estudo-de-caso.md` → `node scripts/caso-docx.mjs 06` → `estudo-de-caso.docx` |
| Gabarito | `estudo-de-caso-notas-do-professor.md` (fora do git) |

## Ordem de leitura

1. [`artigos.md`](artigos.md)
2. O deck, com as notas do apresentador: cada nota traz a fonte do slide
3. `estudo-de-caso.md` e as notas do professor

## Roteiro da aula

| # | Bloco | Fonte | Layout / componentes | Observação |
|---|---|---|---|---|
| 1 | Abertura e retomada | Forense, p. 72-73; Hoje, p. 91 | `capa`, `roteiro`, `pergunta` | Não repetir a teoria da aula 05 |
| 2 | O que interfere | Forense, p. 73; Lim e Dinges; Eysenck; Vuurman; Fisher; Klatte; Sousa e Rueda | `secao`, `figura`, `Grade`, `Nota`, `pergunta` | |
| 3 | Como se avalia | Aplicações, PDF p. 33, 79, 105, 120-121, 125, 197; Toplak; Barkley; Robertson; Albert; Brucki e Nitrini; Rosvold; Epstein | `secao`, `figura`, imagem larga, `pergunta` | Folhas e sequências são inventadas |
| 4 | A BPA-2 | Rueda e Muniz; Rueda e Monteiro; Sousa e Rueda; Cortez; site da Vetor | `secao`, `figura`, `pergunta` | Os artigos são da primeira BPA. Os `[preencher]` dependem do manual |
| 5 | Do perfil à escola | Aplicações, PDF p. 119, 202-204, 318-321; Clínica, cap. 1; Lovett e Nelson | `secao`, `Comparacao`, `caso`, `fecho` | A resposta do caso não aparece no deck nem nas notas |

## Como montar

1. Seguir o roteiro, bloco a bloco, no deck. Não inventar: o que faltar fica `[preencher: …]`.
2. Não reproduzir estímulos, crivo ou tabela normativa da BPA-2.
3. Rodar `npm run lint` e conferir com `npm run dev -- 06`.

## Regras de fonte

- Todo material de terceiros é citado com a fonte.
- Material com direitos autorais só vai para o GitHub **criptografado**: as regras estão em
  [`AGENTS.md`](../../AGENTS.md#material-com-direitos-autorais).
