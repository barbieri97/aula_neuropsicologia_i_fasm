# Aula 03 — orquestração

Este arquivo diz **como** a aula 03 é montada. Ele não tem conteúdo de aula.

Regras gerais do repositório (slides, design system, armadilhas do Slidev, estrutura de
`referencias/`): [`AGENTS.md`](../../AGENTS.md) da raiz.

## Alvos

| | |
|---|---|
| Deck | `aulas/aula-03-percepcao-fundamentos.md` |
| Fontes | [`artigos.md`](artigos.md) e os livros da ementa, pelo [mapa](../../docs/referencias-ementa/index.md) |
| Conteúdo autoral | `docs/` está vazio de propósito: o professor pediu só os slides |
| Figuras próprias | `aulas/public/aula-03-*.svg` |

## Ordem de leitura

1. [`artigos.md`](artigos.md)
2. *Neuropsicologia clínica*, páginas do PDF 32-34, 84-86 e 99
3. *Neuropsicologia hoje*, páginas do PDF 63-65
4. Dumard, páginas 33 e 38

## Roteiro da aula

| # | Bloco | Fonte | Layout / componentes | Observação |
|---|---|---|---|---|
| 1 | Abertura | plano de ensino | `capa`, `roteiro` | |
| 2 | Construir o que se vê | Dumard; Gregory (1997); Wagemans et al. (2012) | `secao`, `Grade`, `figura`, `pergunta` | mostrar a ilusão antes de explicar |
| 3 | Da retina ao córtex | Clínica; Hoje; Zihl e Heywood (2015); Ajina e Bridge (2016) | `secao`, `figura`, `Cerebro`, `Relacao`, `caso`, `pergunta` | casos L.M. e D.B. |
| 4 | Duas vias visuais | Goodale e Milner (1992); Whitwell et al. (2014); Schenk e McIntosh (2010); Kravitz et al. (2011) | `secao`, `caso`, `Comparacao`, `Cerebro`, `pergunta` | caso D.F.; apresentar o modelo e depois a revisão |
| 5 | Quando a percepção falha | Clínica; De Renzi (2000); Chechlacz e Humphreys (2014); Schultz e Bertolucci (2011) | `secao`, `Comparacao`, `caso`, `Cerebro`, `figura`, `pergunta` | caso Dr. P.; negligência só de passagem, é da aula 05 |
| 6 | Fecho | | `fecho` | avaliação, Cubos e estudo de caso ficam na aula 04 |

## Como montar

1. Conferir a afirmação na fonte antes de mudar um slide. Se faltar, `[preencher: …]`.
2. Desenhos de cópias e cenas são ilustrativos e levam esse aviso no slide.
3. Rodar `npm run lint` e conferir com `npm run dev -- 03`.

## Regras de fonte

- Todo material de terceiros é citado com a fonte. Os artigos de apoio que não estão em
  `artigos.md` aparecem no pé do slide ou nas notas, com autor, revista e ano.
- Material com direitos autorais só vai para o GitHub **criptografado**: as regras estão em
  [`AGENTS.md`](../../AGENTS.md#material-com-direitos-autorais).
