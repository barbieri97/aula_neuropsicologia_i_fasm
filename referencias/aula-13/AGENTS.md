# Aula 13 — orquestração

Este arquivo diz **como** a aula 13 é montada. Ele não tem conteúdo de aula.

As fontes desta aula são [`artigos.md`](artigos.md), os PDFs desta pasta e os livros da ementa
(mapa em [`docs/referencias-ementa/`](../../docs/referencias-ementa/index.md)). A pasta `docs/` daqui
está **vazia de propósito**: o professor pediu só os slides. Se ele escrever algo nela, vale `docs/`.

Regras gerais do repositório: [`AGENTS.md`](../../AGENTS.md) da raiz.

## Alvos

| | |
|---|---|
| Deck | `aulas/aula-13-inteligencia-fundamentos.md` |
| Imagens | `aulas/public/aula-13-*` |
| Artigos | `referencias/aula-13/artigos.md` e os PDFs ao lado |

## Limites

- Aula de fundamentos. Escala Wechsler, correção e estudo de caso ficam nas aulas 14 e 15.
- Psicometria geral (z, percentil, precisão, validade) é da aula 02. Aqui entra só o QI de desvio.
- Funções executivas em detalhe são da aula 11. Aqui entra só a relação com a inteligência.

## Roteiro da aula

| # | Bloco | Fonte | Layout / componentes | Observação |
|---|---|---|---|---|
| 1 | Abertura | plano de ensino | `capa`, `roteiro` | |
| 2 | Conceito | Hoje, cap. 4; Forense, cap. 9 | `Grade`, `LinhaDoTempo`, `Termo`, SVG, `pergunta` | Personagens inventados, retomados no bloco 4 |
| 3 | Medida e seus abusos | Hoje, cap. 4; Campos et al. (2014); Rocha (2024); Souza e Boarini (2008); Larry P. v. Riles; Encyclopedia Virginia | `LinhaDoTempo`, `figura`, SVG, `caso`, `Pessoa`, `pergunta` | O caso Carrie Buck envolve violência sexual: avisar a turma |
| 4 | Modelos | Spearman (1904); Cattell (1963); McGrew (2009, 2023); van der Maas et al. (2006); Hartshorne e Germine (2015); Visser et al. (2006); Gottfredson (2003) | SVG, `LinhaDoTempo`, `Comparacao`, `Grade`, `pergunta` | Curvas de idade são esquemáticas |
| 5 | Cérebro | Jung e Haier (2007); Deary et al. (2010); Woolgar et al. (2010); Gläscher et al. (2010); Duncan (2000, 2010); Neubauer e Fink (2009); Friedman et al. (2006); Roca et al. (2010); Falk et al. (2013); Hines (2014); Treffert e Christensen (2005) | `Cerebro`, SVG, `Grade`, `Comparacao`, `figura`, `pergunta` | Sem terracota, salvo em perda por lesão |
| 6 | Vida | Deary et al. (2010); Turkheimer et al. (2003); Ritchie e Tucker-Drob (2018); Flynn (1987); Trahan et al. (2014); Colom et al. (2007); Bratsberg e Rogeberg (2018); Strenze (2007); Aplicações, cap. 9 | SVG, `Grade`, `Nota`, `pergunta` | |
| 7 | Fecho | os blocos anteriores | `fecho` | `proximo` aponta para a aula 14 |

## Como montar

1. Ler a página do livro ou o artigo antes de mudar uma afirmação. O que faltar vira `[preencher: …]`.
2. Rodar `node scripts/lint.mjs aulas/aula-13-inteligencia-fundamentos.md` e conferir com `npm run dev -- 13`.

## Regras de fonte

- Todo material de terceiros é citado com a fonte. Fotos: só domínio público ou CC, com crédito na legenda.
- Material com direitos autorais só vai para o GitHub **criptografado**: ver
  [`AGENTS.md`](../../AGENTS.md#material-com-direitos-autorais).
