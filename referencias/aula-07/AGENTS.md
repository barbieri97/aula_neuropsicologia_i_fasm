# Aula 07 — orquestração

Este arquivo diz **como** a aula 07 é montada. Ele não tem conteúdo de aula.

Regras gerais do repositório (slides, design system, armadilhas do Slidev, estrutura de
`referencias/`): [`AGENTS.md`](../../AGENTS.md) da raiz.

## Alvos

| | |
|---|---|
| Deck | `aulas/aula-07-memoria-fundamentos.md` |
| Imagens | `aulas/public/aula-07-*` |
| Fontes | [`artigos.md`](artigos.md) e os livros da ementa |
| Conteúdo autoral | `docs/` está vazio de propósito: o professor pediu só os slides |

## Ordem de leitura

1. [`artigos.md`](artigos.md): referências verificadas e PDFs disponíveis.
2. Livros da ementa, pelo [mapa](../../docs/referencias-ementa/index.md) (páginas do PDF):
   *Neuropsicologia hoje* 140-159; *Neuropsicologia clínica* 26-29; *Neuropsicologia forense* 74-80.

Se o professor escrever em `docs/`, vale `docs/`.

## Roteiro da aula

| # | Bloco | Fonte | Layout / componentes | Observação |
|---|---|---|---|---|
| 1 | Abertura | — | `capa`, `roteiro` | |
| 2 | Processos e modelo modal | Hoje, cap. 8; Forense, cap. 7; Atkinson e Shiffrin (1968) | `Termo`, `Grade`, SVG | |
| 3 | Curva de posição serial | Glanzer e Cunitz (1966) | atividade, SVG | a lista de palavras fica nas notas e não vem de teste |
| 4 | K.F. e memória operacional | Shallice e Warrington (1970); Baddeley (2000); Hoje, cap. 8 | `caso`, SVG, `Cerebro` | a aula 11 retoma o executivo central |
| 5 | Taxonomia, episódica e semântica, K.C. | Squire (2004); Tulving (2002); Rosenbaum et al. (2005) | `LinhaDoTempo`, SVG, tabela, `caso` | |
| 6 | Não declarativa, prospectiva, dupla dissociação | Hoje, cap. 8; Clínica, cap. 1; Knowlton et al. (1996) | `Grade`, `Termo`, `Comparacao` | |
| 7 | H.M. e a revisão da lesão | Scoville e Milner (1957); Annese et al. (2014); Augustinack et al. (2014); Squire (2009) | `caso`, `Cerebro`, `Relacao`, SVG | |
| 8 | Estruturas, amígdala e LTP | Hoje, cap. 8; Adolphs et al. (2000); Bliss e Lømo (1973) | `figura`, SVG, `Relacao` | |
| 9 | Amnésias, Ribot e Clive Wearing | Hoje, cap. 8; Squire et al. (2015); Ketonis et al. (2025); Wilson et al. (1995, 2008) | SVG, `caso`, `Comparacao` | |
| 10 | Esquecimento e reconstrução | Murre e Dros (2015); Bergman e Roediger (1999); Loftus e Palmer (1974); Holmes et al. (2024) | SVG, `Termo`, `Grade` | dizer o que foi replicado e o que não foi |
| 11 | Fecho | — | `pergunta`, `fecho` | cada parte termina com uma `pergunta` |

## Limites

- Avaliação da memória, RAVLT e estudo de caso são da aula 08.
- Nada de item, lista ou norma de teste neste deck.

## Regras de fonte

- Todo material de terceiros é citado com a fonte.
- Material com direitos autorais só vai para o GitHub **criptografado**: as regras estão em
  [`AGENTS.md`](../../AGENTS.md#material-com-direitos-autorais).
- Depois de mexer no deck: `npm run lint` e `npm run dev -- 07`.
