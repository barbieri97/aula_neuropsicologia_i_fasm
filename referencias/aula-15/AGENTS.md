# Aula 15 — orquestração

Diz **como** a aula 15 é montada, sem conteúdo de aula. As fontes são [`artigos.md`](artigos.md) e os
livros da ementa, pelo [mapa das referências](../../docs/referencias-ementa/index.md). A pasta `docs/`
está vazia de propósito: o professor pediu só os slides.

Regras gerais do repositório: [`AGENTS.md`](../../AGENTS.md) da raiz.

## Alvos

| | |
|---|---|
| Deck | `aulas/aula-15-inteligencia-correcao-e-estudo-de-caso.md` |
| Imagens | `aulas/public/aula-15-*.svg` |
| Estudo de caso | `estudo-de-caso.md` → `node scripts/caso-docx.mjs 15` → `estudo-de-caso.docx` |
| Notas do professor | `estudo-de-caso-notas-do-professor.md`, fora do git |
| Material de apoio | `referencias/aula-15/`: `artigos.md` e os PDFs dos artigos abertos |
| Aulas vizinhas | a 13 dá as teorias; a 14, a estrutura do WAIS-III e o passo a passo da correção |

A versão do WAIS e os subtestes por índice seguem [`../aula-14/AGENTS.md`](../aula-14/AGENTS.md). Se mudarem
lá, revise aqui o slide "O que somar na etapa 1", o caso e as notas do professor.

## Roteiro da aula

| # | Bloco | Fonte | Layout / componentes | Observação |
|---|---|---|---|---|
| 1 | Retomada da correção | aula 14 | `pergunta`, SVG | não repete o passo a passo |
| 2 | Do escore ao sentido | Aplicações, cap. sobre suspeita de deficiência intelectual (PDF 145-157); Forense (PDF 199-203); Freberg et al. (2008); Fiorello et al. (2007); Binder et al. (2009); McGill et al. (2018) | SVG, `figura`, `Grade`, tabela | níveis, discrepância, significância e frequência |
| 3 | O debate do perfil | McDermott et al. (1990); Watkins (2003); McGill et al. (2018); Valentini et al. (2015) | `LinhaDoTempo`, `Grade`, SVG | mostrar os dois lados |
| 4 | A pessoa e o contexto | Clínica, cap. 1 (PDF 20-25); Carraher et al. (1985); Bertola et al. (2021); Tassé et al. (2012); site da AAIDD; Moore v. Texas (2017) | SVG, `figura`, `Grade` | Hall v. Florida está na 14 |
| 5 | Responder à perícia | LOAS, arts. 20 e 40-B; Portaria Conjunta MDS/INSS 34/2025; Duarte et al. (2017); Resolução CFP 06/2019; Aplicações, cap. 12 (PDF 191-207) | tabela, SVG, `caso`, `LinhaDoTempo` | a turma termina a correção em sala |

## Endereços das fontes oficiais

- LOAS: https://www.planalto.gov.br/ccivil_03/leis/l8742compilado.htm
- Moore v. Texas: https://www.law.cornell.edu/supremecourt/text/15-797
- AAIDD: https://www.aaidd.org/intellectual-disability/definition

## Regras de fonte

- As regras do BPC mudam: confira a lei compilada antes de cada oferta da disciplina.
- Nada de item, estímulo, gabarito ou norma real do teste. O que depende do manual fica `[preencher: …]`.
- A resposta do caso só existe nas notas do professor. Ela não entra no deck nem nas notas dos slides.
- Os PDFs têm direitos autorais: só entram no GitHub criptografados.
- Depois de mexer: `node scripts/lint.mjs aulas/aula-15-inteligencia-correcao-e-estudo-de-caso.md`.
