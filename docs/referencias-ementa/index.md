# Mapa das referências da ementa

O que há em cada página dos cinco livros de `referencias/referencias-ementa/`. O mapa existe para que
ninguém precise ler os livros inteiros de novo: consulte aqui, escolha poucas páginas e abra só elas.

> **O mapa não é fonte.** Ele só diz em que página procurar. Todo conteúdo que for para aula, `docs/` ou
> resposta ao professor sai da leitura da página no PDF do livro, nunca da descrição daqui. Se não der
> para abrir o PDF, diga isso e deixe `[preencher: …]`; não complete de memória.

## Como consultar

1. Procure o assunto em [Por tema](#por-tema) ou o teste em [indice-instrumentos.md](indice-instrumentos.md).
2. Abra o mapa do livro indicado e leia a linha das páginas, para confirmar que são as certas.
3. Extraia só essas páginas do PDF. O número é sempre o da **página do PDF**:

   ```bash
   pdftotext -layout -upw "$(node --env-file=.env -p process.env.SENHA_DOCS)" -f 140 -l 147 \
     referencias/referencias-ementa/neuropsicologia_hoje_2004.pdf -
   ```

   Os PDFs são protegidos por senha: a variável é `SENHA_DOCS`, no `.env`. Não escreva o valor em lugar
   nenhum. Se ela estiver vazia, peça ao professor que a preencha.

4. Se a página tiver figura ou tabela, olhe a imagem: o texto extraído de tabela costuma sair embaralhado.

Na linha "Só referências (pule)" não há conteúdo, só a bibliografia do capítulo.

## Os cinco livros

| Livro | Nome curto | Bom para | Mapa |
|---|---|---|---|
| *Neuropsicologia: aplicações clínicas* (2016) | Aplicações | o passo a passo do exame, laudo, reabilitação e intervenção | [aplicacoes-clinicas-2016.md](aplicacoes-clinicas-2016.md) |
| *Neuropsicologia clínica* (2017) | Clínica | funções cognitivas, neuroimagem e doenças, uma a uma | [neuropsicologia-clinica-2017.md](neuropsicologia-clinica-2017.md) |
| *Neuropsicologia*, de Katia Dumard (2016) | Dumard | texto introdutório: história, avaliação e aprendizagem escolar | [dumard-2016.md](dumard-2016.md) |
| *Neuropsicologia forense* (2015) | Forense | perícia, direito e a implicação legal de cada quadro | [forense-2015.md](forense-2015.md) |
| *Neuropsicologia hoje* (2004) | Hoje | teoria: neuroanatomia, atenção, memória, linguagem | [hoje-2004.md](hoje-2004.md) |

A referência completa está no topo de cada mapa.

## Página do PDF e página impressa

| Livro | Para citar |
|---|---|
| Aplicações | não há página impressa; cite autores e capítulo |
| Clínica | a página do PDF não é a do livro; cite o capítulo. O PDF não diz quem escreveu cada um |
| Dumard | a página do PDF é a impressa |
| Forense, Hoje | o mapa traz as duas: abra pela do PDF, cite pela impressa |

## Por tema

Páginas do PDF. A primeira indicação de cada linha é o melhor ponto de partida.

### Fundamentos

| Tema | Onde |
|---|---|
| O que é neuropsicologia | Aplicações 27-28; Dumard 10-13; Clínica 16; Forense 17-19 |
| História da área | Dumard 14-20; Hoje 11-17; Forense 15-16; Aplicações 28-30 |
| Neuropsicologia no Brasil e regulamentação | Dumard 21-22; Hoje 29-31 (testes, até 2004) |
| Localizacionismo, redes e desconexão | Aplicações 28-30; Hoje 175-177 |
| Dupla dissociação | Aplicações 29; Hoje 96, 187 |
| Luria e as três unidades funcionais | Dumard 19-20; Hoje 70-71; Forense 16, 120 |
| Métodos de estudo (lesão, EEG, imagem) | Aplicações 45-53; Clínica 41-43; Hoje 204-206 |

### Cérebro

| Tema | Onde |
|---|---|
| Neurônio, sinapse e neurotransmissores | Hoje 45-46; Clínica 87-91, 404-408; Dumard 31-32 |
| Neuroanatomia geral | Hoje 47-60; Forense 55-64 |
| Lobos e áreas do córtex | Clínica 75-86; Hoje 60-66; Forense 60-63 |
| Sistema límbico | Hoje 58-60; Forense 63-64, 110-111 |
| Núcleos da base e circuitos frontossubcorticais | Hoje 57-58, 347-350; Clínica 35, 254 |
| Eixos de organização do cérebro | Aplicações 137-139 |
| Neuroimagem por doença | Clínica 44-69 |
| Desenvolvimento e maturação cerebral | Hoje 213-223 |
| Plasticidade e recuperação | Aplicações 248-250, 397; Hoje 221-222, 266 |

### Funções cognitivas

| Tema | Onde |
|---|---|
| Visão rápida de todas | Clínica 24-38; Dumard 32-39 |
| Atenção: tipos | Forense 67-71; Hoje 97-98; Clínica 37 |
| Atenção: teorias | Hoje 83-103, 113-125 |
| Negligência | Hoje 110-111; Clínica 33-34 |
| Memória: sistemas e modelos | Hoje 140-147, 156-159; Clínica 26-29; Forense 74-79 |
| Amnésia e o caso H.M. | Hoje 147-154, 287-289; Forense 79-80 |
| Memória operacional | Hoje 143-147; na infância, Hoje 227-235 |
| Linguagem e afasias | Hoje 177-203; Clínica 29-32; Forense 100-106 |
| Percepção, agnosias e praxias | Clínica 32-34; Dumard 32-33 |
| Funções executivas e lobo frontal | Hoje 129-136; Forense 117-122; Clínica 34-37; Aplicações 278 |
| Inteligência | Hoje 67-81; Clínica 24-25; Forense 93-96 |
| Emoção | Forense 109-114; Aplicações 49-53 |
| Pensamento | Forense 84-91; Aplicações 78 |
| Cognição social e teoria da mente | Aplicações 126-128; Clínica 394 |

### Avaliação

| Tema | Onde |
|---|---|
| Etapas e indicações do exame | Aplicações 32-38; Clínica 17-23; Dumard 23-26 |
| Entrevista e anamnese | Aplicações 58-71; Clínica 17 |
| Exame do estado mental | Aplicações 74-86 |
| Montar a bateria; fixa ou flexível | Aplicações 116-129; Hoje 279-282 |
| Medida, validade, precisão e normas | Aplicações 89-98; Hoje 23-26 |
| Escore z, percentil e mudança confiável | Aplicações 213-221; Clínica 20-21 |
| Funcionalidade e vida diária | Aplicações 101-112 |
| Tipos de diagnóstico | Aplicações 134-142 |
| Laudo | Aplicações 191-207; no contexto judicial, Forense 272-275 e Aplicações 377-379 |
| Avaliação da criança | Hoje 250-263, 223-225; Aplicações 62-65 |
| Avaliação do idoso e baixa escolaridade | Aplicações 162-171; Hoje 394-400 |
| Simulação | Aplicações 175-188; Forense 254-260 |

### Quadros clínicos

| Tema | Onde |
|---|---|
| AVC | Clínica 94-101; imagem, Clínica 67-69 |
| Traumatismo cranioencefálico | Hoje 294-301; Clínica 126-131; Forense 218-225 |
| Epilepsia | Clínica 103-116; Hoje 282-289 |
| Crises psicogênicas | Clínica 118-123 |
| Esclerose múltipla | Hoje 314-326; Clínica 149-154 |
| Parkinson | Hoje 343-360; Clínica 134-139; Forense 211-216 |
| Envelhecimento normal | Hoje 380-387; Clínica 196-203; modelo HAROLD, Hoje 409-437 |
| Comprometimento cognitivo leve | Clínica 217-221; Hoje 387-390; Aplicações 69-70 |
| Demência: conceito e classificação | Clínica 206-215 |
| Alzheimer | Clínica 224-228; Forense 204-209 |
| Outras demências | Clínica 231-283 (uma por capítulo) |
| Depressão | Forense 156-162; no idoso, Aplicações 357-362; com doença neurológica, Clínica 287-293 |
| Bipolar | Forense 164-172 |
| Ansiedade, TOC e estresse pós-traumático | Forense 175-180, 183-189, 191-197 |
| Esquizofrenia e outras psicoses | Forense 127-136, 139-146 |
| Álcool e outras drogas | Forense 227-233; cocaína, Hoje 365-377 |
| Personalidade e controle de impulsos | Forense 235-241, 243-251 |
| TDAH | Clínica 299-339; no adulto, Forense 149-154; Dumard 72-75 |
| Autismo | Clínica 386-397 |
| Dislexia | Clínica 351-358; Aplicações 333-339; Dumard 54-56 |
| Discalculia e disgrafia | Aplicações 332-339; Clínica 365-366; Dumard 57-59 |
| Dificuldades escolares em geral | Clínica 362-370; Dumard 48-53, 66-71 |
| Deficiência intelectual | Aplicações 145-157; Forense 199-203 |
| Síndromes genéticas | Clínica 372-381 |

### Intervenção

| Tema | Onde |
|---|---|
| Do exame ao plano de intervenção | Aplicações 225-236 |
| Fundamentos da reabilitação | Aplicações 240-257; Hoje 303-307 |
| Reabilitação da memória | Aplicações 294-311 |
| Reabilitação das funções executivas | Aplicações 277-291; na escola, Aplicações 315-324 |
| Reabilitação na infância | Hoje 265-276; Aplicações 328-331 |
| Reabilitação do idoso | Hoje 398-405; Aplicações 357-362 |
| Análise do comportamento e TCC | Aplicações 261-275, 343-354 |
| Treino informatizado e neuromodulação | Aplicações 409-418, 392-405 |
| Remédios e cognição | Aplicações 382-388; Clínica 404-411, 413-424 |

### Área forense

| Tema | Onde |
|---|---|
| Perícia: o que é e como funciona | Forense 44-53; Aplicações 365-380 |
| Imputabilidade e capacidade civil | Forense 34-35, 40-41; Aplicações 368-371 |
| Jovens infratores | Forense 262-266 |

### Casos clínicos

Todos são casos publicados pelos autores. Servem para estudo; não os transcreva para slides.

| Caso | Onde |
|---|---|
| J.B., exame completo comentado | Aplicações 34-36 |
| A.S. e M.F., uso da estatística | Aplicações 216-221 |
| David, reabilitação executiva após AVC | Aplicações 284-286 |
| Deficiência intelectual, análise funcional | Aplicações 273-275 |
| J., 13 anos, transtorno de aprendizagem | Clínica 368-370 |
| V.P., traumatismo cranioencefálico | Hoje 299-301 |
| C.B., reabilitação acompanhada | Hoje 308-312 |
| Esclerose múltipla | Hoje 323-326 |

## Cuidados

- **Direito autoral.** Os livros são para consulta. Não copie trecho, tabela ou figura para `docs/`,
  deck ou outro arquivo versionado: escreva com suas palavras e cite a fonte. Este mapa segue a mesma
  regra, e só descreve.
- **Texto escaneado.** Forense e Hoje têm erros de leitura. No Forense, "ção" costuma sair "cáo"
  (`atencáo`, `funcáo`). No Hoje, há palavras com letras separadas. Para buscar, use só o começo da
  palavra (`aten`, `mem.r`), sem acento.
- **Idade do material.** Critérios diagnósticos, leis, normas do CFP e situação dos testes são da época
  de cada livro (2004 a 2017). Confira a versão atual antes de levar para a aula.
- **Falhas nos PDFs.** No Hoje, faltam as páginas impressas 57 (capítulo 3) e 121 (fim do capítulo
  6), e a página 190 do PDF repete a 189. No Clínica, a 51 é só imagem, e a legenda está na 52.
