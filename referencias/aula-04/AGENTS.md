# Aula 04 — orquestração

Este arquivo diz **como** a aula 04 é montada. Ele não tem conteúdo. As fontes do deck são os
artigos de [`artigos.md`](artigos.md) e os livros da ementa. `docs/` está vazio de propósito: é o
espaço do texto autoral do professor. Quando houver texto lá, ele passa a valer.

Regras gerais do repositório (slides, design system, armadilhas do Slidev, estrutura de
`referencias/`): [`AGENTS.md`](../../AGENTS.md) da raiz.

## Alvos

| | |
|---|---|
| Deck | `aulas/aula-04-percepcao-avaliacao.md` |
| Fontes | [`artigos.md`](artigos.md) e `docs/referencias-ementa/` |
| Estudo de caso | `estudo-de-caso.md`, que gera `estudo-de-caso.docx` com `node scripts/caso-docx.mjs 04` |
| Notas do professor | `estudo-de-caso-notas-do-professor.md` (fora do Git) |
| Imagens | `aulas/public/aula-04-*.svg`, feitas para a aula |

## Ordem de leitura

1. [`artigos.md`](artigos.md)
2. *Neuropsicologia clínica* (2017), cap. 1, PDF p. 17-34
3. *Neuropsicologia: aplicações clínicas* (2016), PDF p. 34-36, 123-124, 165 e 210-214
4. *Neuropsicologia hoje* (2004), PDF p. 298-300
5. `estudo-de-caso.md` e as notas do professor

## Roteiro da aula

| Bloco | Fonte | Layout | Observação |
|---|---|---|---|
| Abertura | | `capa`, `roteiro` | |
| Antes do teste | *Clínica* cap. 1; *Aplicações* caps. 7 e 10 | `secao`, `pergunta`, `Grade`, tabela | Retoma a aula 03 em duas perguntas |
| O exame da percepção | *Clínica* cap. 1; Goodale 1991; Milner 1991; Perenin 1988; Borchers 2013; Chechlacz 2014 | `secao`, `LinhaDoTempo`, `Comparacao`, `figura`, `Termo` | A teoria das vias fica na aula 03 |
| O subteste Cubos | Kohs 1920; Gazzaniga 1965; Toraldo 2004; Warrington 1986; Joung 2021; Joy 2001; Dunn 2021; Shah 1993 | `secao`, `figura`, `Cerebro`, `Grade`, tabela | Modelos inventados, sem equivalência com o teste |
| Do escore à resposta | Banhato 2007; Nascimento 2002; *Aplicações* cap. 13; manual do WAIS-III | `secao`, tabela, `Grade`, `caso` | O que depende do manual está como `[preencher]` |
| Fecho | | `fecho` | Próxima: aula 05 |

## Como montar

1. Ler as fontes na ordem acima. Não inventar conteúdo: se faltar, apontar o que falta com
   `[preencher: …]`.
2. Seguir o roteiro, bloco a bloco, no deck `aulas/aula-04-percepcao-avaliacao.md`.
3. Imagens vão em `aulas/public/`; créditos e fontes vêm de `artigos.md` e dos livros da ementa.
4. Rodar `npm run lint` e conferir com `npm run dev -- 04`.

## Regras de fonte

- Todo material de terceiros é citado com a fonte.
- Material com direitos autorais só vai para o GitHub **criptografado**: as regras estão em
  [`AGENTS.md`](../../AGENTS.md#material-com-direitos-autorais).
