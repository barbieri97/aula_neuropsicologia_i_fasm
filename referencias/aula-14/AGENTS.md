# Aula 14 — orquestração

Diz **como** a aula 14 é montada, sem conteúdo de aula. As fontes são [`artigos.md`](artigos.md) e os
livros da ementa, pelo [mapa das referências](../../docs/referencias-ementa/index.md). A pasta `docs/`
está vazia de propósito: o professor pediu só os slides.

Regras gerais do repositório: [`AGENTS.md`](../../AGENTS.md) da raiz.

## Alvos

| | |
|---|---|
| Deck | `aulas/aula-14-inteligencia-avaliacao-e-correcao.md` |
| Imagens | `aulas/public/aula-14-*.svg` |
| Material de apoio | `referencias/aula-14/`: `artigos.md` e os PDFs dos artigos abertos |
| Aulas vizinhas | a 13 dá as teorias; a 15 interpreta o perfil e traz o caso; Cubos está na 04 |

## Versão do WAIS adotada (vale para a aula 15)

**WAIS-III**, adaptação brasileira de Elizabeth do Nascimento, de 16 a 89 anos.

- Não foi achada adaptação brasileira publicada do WAIS-IV nem do WAIS-5.
- Situação no SATEPSI: sites de terceiros o dão como favorável. A busca oficial pede verificação
  humana ("Não sou um robô") e não foi consultada.
  `[preencher: conferir em satepsi.cfp.org.br a situação, a validade das normas e a editora]`
- Se o professor trocar de versão, mudam os subtestes e os índices: refazer as partes 2 e 4 do deck.

## Subtestes por índice (vale para a aula 15)

| Índice | Subtestes |
|---|---|
| Compreensão Verbal (ICV) | Vocabulário, Semelhanças, Informação |
| Organização Perceptual (IOP) | Completar Figuras, Cubos, Raciocínio Matricial |
| Memória Operacional (IMO) | Aritmética, Dígitos, Sequência de Números e Letras |
| Velocidade de Processamento (IVP) | Códigos, Procurar Símbolos |
| Fora dos quatro índices | Compreensão, Arranjo de Figuras, Armar Objetos |

Escala Verbal: Vocabulário, Semelhanças, Aritmética, Dígitos, Informação, Compreensão e Sequência de
Números e Letras. Escala de Execução: Completar Figuras, Códigos, Cubos, Raciocínio Matricial, Arranjo
de Figuras, Procurar Símbolos e Armar Objetos.

- Nem todo subteste da escala entra na soma do QI.
  `[preencher: manual brasileiro, quais subtestes entram em cada QI e as regras de substituição]`
- As fontes divergem. *Neuropsicologia hoje* (2004, p. 73) põe Compreensão no ICV e Armar Objetos no
  IOP. Valentini et al. (2015, p. 128) listam o ICV com três subtestes e trazem "C" no IOP, ao que
  tudo indica por Cubos ("CB"). A tabela acima segue Valentini et al. (2015) com essa correção.
  Conferir com o manual.

## Roteiro da aula

| # | Bloco | Fonte | Layout / componentes | Observação |
|---|---|---|---|---|
| 1 | Quando e por que avaliar | Aplicações, cap. 9 (PDF 146-155); Hoje, p. 74-75; Clínica, cap. 1 (PDF 24) | `pergunta`, `Grade`, `Comparacao` | retoma a aula 13 |
| 2 | O WAIS-III por dentro | Nascimento e Figueiredo (2002); Valentini et al. (2015); Clínica (PDF 25-26); Hoje, p. 71-73; Gläscher et al. (2009) | `LinhaDoTempo`, `Cerebro`, SVG | itens todos inventados |
| 3 | Aplicar do jeito padronizado | Nascimento e Figueiredo (2002); Roberts e Davis (2015); Nascimento e Flores-Mendoza (2007) | SVG, `Grade`, `pergunta` | regras só em nível conceitual |
| 4 | Corrigir passo a passo | Crawford e Garthwaite (2009); Aplicações, cap. 13 (PDF 213-214); Ryan e Schnakenberg-Ott (2003); Styck e Walsh (2016) | SVG do fluxo | a aula 15 retoma o fluxo |
| 5 | Exercício guiado | escala inventada | tabelas, `pergunta` | nenhum número vem de norma real |

## Esquemas que a aula 15 pode retomar

- `aulas/public/aula-14-fluxo.svg`: os seis passos da correção.
- `aulas/public/aula-14-estrutura.svg`: os 14 subtestes por índice.
- `aulas/public/aula-14-escalas.svg`: ponderado, composto e percentil na mesma curva.

## Regras de fonte

- Nada de item, estímulo, gabarito ou norma real do teste. O que depende do manual fica `[preencher: …]`.
- As tabelas do exercício são inventadas e dizem isso em toda parte. Não usar com ninguém.
- Os PDFs têm direitos autorais: só entram no GitHub criptografados.
- Depois de mexer: `node scripts/lint.mjs aulas/aula-14-inteligencia-avaliacao-e-correcao.md`.
