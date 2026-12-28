# Aula 02 — orquestração

Este arquivo diz **como** a aula 02 é montada. Ele não tem conteúdo. As fontes são
[`artigos.md`](artigos.md) e os livros da ementa. A pasta `docs/` está vazia de propósito: é o
espaço do texto do professor. Quando houver texto lá, vale o que está em `docs/`.

Regras gerais do repositório (slides, design system, armadilhas do Slidev, estrutura de
`referencias/`): [`AGENTS.md`](../../AGENTS.md) da raiz.

## Alvos

| | |
|---|---|
| Deck | `aulas/aula-02-historia-e-epistemologia-da-neuropsicologia.md` |
| Fontes | [`artigos.md`](artigos.md) e os livros mapeados em `docs/referencias-ementa/` (raiz do repositório) |
| Texto do professor | `referencias/aula-02/docs/` |
| Imagens | `aulas/public/aula-02-*` |

## Ordem de leitura

1. [`artigos.md`](artigos.md)
2. Mapa dos livros da ementa, em `docs/referencias-ementa/index.md`, e depois as páginas indicadas no roteiro
3. `docs/`, quando houver texto

## Roteiro da aula

| # | Bloco | Fonte | Layout / componentes | Observação |
|---|---|---|---|---|
| 0 | Abertura | | `capa`, `roteiro` | |
| 1 | O que a neuropsicologia estuda | Dumard (2016), p. 12-22; Aplicações clínicas (2016), cap. 1 | `secao`, `<Grade>`, `<Termo>`, `pergunta` | |
| 2 | Um lugar para cada função? | Harlow (1848); Macmillan (2008); Macmillan e Lena (2010); Van Horn et al. (2012); Dronkers et al. (2007); Parker Jones et al. (2018); Roelofs (2024) | `secao`, `figura`, `<Cerebro>`, `<Pessoa>`, SVG, `pergunta` | Separar fato e exagero em Gage. Em Dumard, conferir com outra fonte a classificação de Lashley |
| 3 | Sistemas e conexões | Neuropsicologia hoje (2004), p. 64-65; Catani e ffytche (2005); Geschwind (1965); Thiebaut de Schotten et al. (2015) | `secao`, `<Pessoa>`, `<LinhaDoTempo>`, SVG, `pergunta` | H.M. e afasias só como marco; o detalhe fica nas aulas próprias |
| 4 | O que uma lesão prova | Neuropsicologia hoje (2004), p. 173; Teuber (1955); Dunn e Kirsner (2003); Aplicações clínicas (2016), caps. 1 e 2 | `secao`, `<Nota>`, SVG, `pergunta` | Barras da dissociação são ilustrativas |
| 5 | Do Brasil ao escore | Hazin et al. (2018); Resolução CFP nº 23/2022; Aplicações clínicas (2016), cap. 13; Brucki e Rocha (2004) | `secao`, `<LinhaDoTempo>`, SVG, `pergunta` | Conferir a resolução vigente antes de cada oferta |
| 6 | Fechamento | | `fecho` | Próxima aula: percepção |

Esta aula não tem teste associado nem estudo de caso.

## Como montar

1. Ler as fontes na ordem acima. Não inventar conteúdo: o que falta fica como `[preencher: …]`.
2. Seguir o roteiro, bloco a bloco, no deck.
3. Creditar imagem de terceiros em `<Fonte>` ou na legenda. Só domínio público ou licença livre.
4. Rodar `npm run lint` e conferir com `npm run dev -- 02`.
