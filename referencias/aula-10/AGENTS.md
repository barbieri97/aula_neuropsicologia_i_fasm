# Aula 10 — orquestração

Este arquivo diz **como** a aula 10 é montada. Ele não tem conteúdo de aula.

As fontes desta aula são [`artigos.md`](artigos.md) e os livros da ementa
([`docs/referencias-ementa/index.md`](../../docs/referencias-ementa/index.md)). A pasta `docs/` está
vazia de propósito: o professor pediu só os slides. Se ele escrever algo lá, passa a valer `docs/`.

Regras gerais do repositório (slides, design system, armadilhas do Slidev, estrutura de
`referencias/`): [`AGENTS.md`](../../AGENTS.md) da raiz.

## Alvos

| | |
|---|---|
| Deck | `aulas/aula-10-linguagem-avaliacao.md` |
| Imagens | `aulas/public/aula-10-*.svg`, próprias; `aula-10-samuel-johnson.jpg`, domínio público |
| Artigos | [`artigos.md`](artigos.md) e os PDFs desta pasta |
| Estudo de caso | `estudo-de-caso.md` → `node scripts/caso-docx.mjs 10` → `estudo-de-caso.docx` |
| Gabarito | `estudo-de-caso-notas-do-professor.md` (fora do git) |

## Ordem de leitura

1. [`artigos.md`](artigos.md)
2. O deck, com as notas do apresentador: cada nota traz a fonte do slide
3. `estudo-de-caso.md` e as notas do professor

## Roteiro da aula

| # | Bloco | Fonte | Layout / componentes | Observação |
|---|---|---|---|---|
| 1 | Antes de testar | Hoje, cap. 9, p. 186-191; Forense, cap. 10; Pereira e Ortiz; Critchley | `secao`, `pergunta`, SVG, `Pessoa` | Os tipos de afasia são da aula 09: aqui só se retomam |
| 2 | O roteiro clínico | Clínica, cap. 1; Hoje, cap. 9, p. 184-192 | `secao`, tabelas, `Grade`, `LinhaDoTempo`, SVG | Todos os itens de exemplo são inventados |
| 3 | A bateria MTL-Brasil | Pagliarin e col. 2014 e 2015; Medeiros e Ortiz; Costa e col.; Altmann e col. | `secao`, tabelas, `Grade`, SVG, `pergunta` | Os `[preencher]` dependem do manual e do SATEPSI |
| 4 | A afasia nos outros testes | Bonini e Radanovic; Varley e col.; Fedorenko e Varley; Luria e col. | `secao`, SVG, `Comparacao`, `Pessoa` | |
| 5 | Afasia e capacidade de decidir | Carr; Kagan e col.; Lei 13.146/2015; Código Civil; CPC | `secao`, SVG, `caso`, `fecho` | A resposta do caso não aparece no deck nem nas notas |

## Como montar

1. Seguir o roteiro, bloco a bloco, no deck. Não inventar: o que faltar fica `[preencher: …]`.
2. Não mostrar item, estímulo, gabarito nem tabela normativa do MTL-Brasil.
3. Conferir a legislação no site do Planalto antes de cada oferta. Os livros da ementa trazem a
   redação do Código Civil anterior a 2015.
4. Mudou o caso? Rodar `node scripts/caso-docx.mjs 10` e rever as notas do professor.
5. Rodar `npm run lint` e conferir com `npm run dev -- 10`.

## Regras de fonte

- Todo material de terceiros é citado com a fonte.
- Material com direitos autorais só vai para o GitHub **criptografado**: as regras estão em
  [`AGENTS.md`](../../AGENTS.md#material-com-direitos-autorais).
