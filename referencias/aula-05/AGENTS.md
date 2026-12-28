# Aula 05 — orquestração

Este arquivo diz **como** a aula 05 é montada. Ele não tem conteúdo de aula.

Regras gerais do repositório (slides, design system, armadilhas do Slidev, estrutura de
`referencias/`): [`AGENTS.md`](../../AGENTS.md) da raiz.

## Alvos

| | |
|---|---|
| Deck | `aulas/aula-05-atencao-fundamentos.md` |
| Figuras | `aulas/public/aula-05-*.svg`, todas próprias |
| Fontes | [`artigos.md`](artigos.md) e os livros da ementa, pelo mapa em `docs/referencias-ementa/` |
| `docs/` | vazio de propósito: o professor pediu só os slides |

## Ordem de leitura

1. [`artigos.md`](artigos.md)
2. *Neuropsicologia hoje* (2004), cap. 5 e 6
3. *Neuropsicologia forense* (2015), capítulo de atenção
4. *Neuropsicologia clínica* (2017), cap. 1 e capítulo sobre TDAH (só nas notas)

## Roteiro da aula

| # | Bloco | Fonte | Layout / componentes | Observação |
|---|---|---|---|---|
| 0 | Abertura | — | `capa`, `roteiro` | |
| 1 | Por que selecionar | Livros de 2004, 2015 e 2017; Warm (2008); Sohlberg e Mateer (1987) | `secao`, `Termo`, `Grade`, `figura`, tabelas, `pergunta` | Avisar que a classificação varia entre autores |
| 2 | Onde fica o filtro | Cherry, Treisman, Lavie, Treisman e Gelade; livro de 2004, cap. 5 | `secao`, `figura`, SVG, `Relacao`, `pergunta` | R.M. é o caso famoso |
| 3 | Os limites do dia a dia | Simons e Chabris; Drew; Rogers e Monsell; Strayer | `secao`, `Nota`, `Grade`, SVG, `pergunta` | Vídeo externo; demonstração cronometrada |
| 4 | As redes da atenção | Posner (1980); Posner e Petersen; Corbetta e Shulman; livro de 2004, cap. 5 e 6 | `secao`, SVG, `LinhaDoTempo`, `Cerebro`, tabela, `pergunta` | Mapa por áreas aproximadas |
| 5 | Negligência | Bisiach e Luzzatti; Corbetta e Shulman (2011); Guariglia (2013) | `secao`, `Relacao`, `Cerebro`, SVG, `pergunta` | Terracota só no lado omitido e na lesão |
| 6 | Fecho | — | `fecho` | Aponta para a aula 06 |

## Limites

- Avaliação, BPA-2 e estudo de caso ficam na aula 06.
- Inibição e memória operacional ficam na aula 11.

## Como montar

1. Conferir a fonte antes de mudar uma afirmação. O que faltar fica como `[preencher: …]`.
2. Rodar `npm run lint` e conferir com `npm run dev -- 05`.

## Regras de fonte

- Todo material de terceiros é citado com a fonte.
- Material com direitos autorais só vai para o GitHub **criptografado**: as regras estão em
  [`AGENTS.md`](../../AGENTS.md#material-com-direitos-autorais).
