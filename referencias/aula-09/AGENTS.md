# Aula 09 — orquestração

Este arquivo diz **como** a aula 09 é montada. Ele não tem conteúdo. As fontes desta aula são
[`artigos.md`](artigos.md) e os livros da ementa
([índice](../../docs/referencias-ementa/index.md)). `docs/` está vazio de propósito: é reservado
ao texto do professor. Quando ele escrever ali, `docs/` passa a valer sobre o resto.

Regras gerais do repositório (slides, design system, armadilhas do Slidev, estrutura de
`referencias/`): [`AGENTS.md`](../../AGENTS.md) da raiz.

## Alvos

| | |
|---|---|
| Deck | `aulas/aula-09-linguagem-fundamentos.md` |
| Fontes | [`artigos.md`](artigos.md) e livros da ementa |
| Imagens | `aulas/public/aula-09-*` |
| Material de apoio | `referencias/aula-09/`, ao lado de `docs/` |

## Ordem de leitura

1. [`artigos.md`](artigos.md)
2. *Neuropsicologia hoje* (2004), capítulo de linguagem, PDF p. 173-204
3. *Neuropsicologia clínica* (2017), cap. 1, PDF p. 29-32
4. *Neuropsicologia forense* (2015), cap. 10, PDF p. 99-107

## Roteiro da aula

Cada linha é um bloco da aula. As notas de cada slide trazem a fonte exata.

| # | Bloco | Fonte | Layout / componentes | Observação |
|---|---|---|---|---|
| 1 | Abertura | | `capa`, `roteiro` | |
| 2 | O que é linguagem | Forense, cap. 10; Hoje; Schirmer 2004 | `secao`, `pergunta`, SVG, `Grade`, tabela, `Termo` | Falta a referência de linguística para língua e fala |
| 3 | Do modelo clássico às duas vias | Dronkers 2007; Domanski 2013; Roelofs 2024; Tremblay 2016; Hickok 2007 | `secao`, `caso`, `figura`, `pergunta`, SVG, `Nota` | Foco na função; os marcos históricos ficam na aula 02 |
| 4 | Os dois hemisférios | Knecht 2000; de Haan 2020; Ross 1981; Forense, cap. 10 | `secao`, SVG, `Comparacao`, `pergunta` | |
| 5 | As afasias e os quadros parecidos | Clínica, cap. 1; Hoje; Utianski 2023; Cera 2019 | `secao`, `Termo`, SVG, `Cerebro`, `Relacao`, `Comparacao`, `caso`, `pergunta` | Avaliação e MTL-Brasil ficam na aula 10 |
| 6 | Leitura e desenvolvimento | Coltheart 2001; Salles 2007; Schirmer 2004; Mayberry 2002; Jones 1995 | `secao`, SVG, `pergunta`, `caso`, `Nota` | Genie sempre com a ressalva ética |
| 7 | Fecho | | `fecho` | Aponta para a aula 10 |

## Como montar

1. Ler as fontes na ordem acima. Não inventar conteúdo que não esteja nelas: o que faltar fica
   como `[preencher: …]`.
2. Seguir o roteiro, bloco a bloco, no deck `aulas/aula-09-linguagem-fundamentos.md`.
3. Imagens vão em `aulas/public/`; créditos e fontes vêm de `artigos.md`.
4. Rodar `npm run lint` e conferir com `npm run dev -- 09`.

## Regras de fonte

- Todo material de terceiros é citado com a fonte.
- Material com direitos autorais só vai para o GitHub **criptografado**: as regras estão em
  [`AGENTS.md`](../../AGENTS.md#material-com-direitos-autorais).
