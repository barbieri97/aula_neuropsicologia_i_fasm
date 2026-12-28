---
theme: none
title: "Inteligência: avaliação, teste associado e correção"
info: Quando avaliar a inteligência, como o WAIS-III é organizado e como se corrige, passo a passo.
colorSchema: light
download: true
layout: capa
kicker: Neuropsicologia I · FASM
subtitle: O WAIS-III, da resposta ao índice
meta: Aula 14 · Prof. André Peres Barbieri
---

---
layout: roteiro
title: Roteiro
itens:
  - { tema: Quando e por que avaliar, desc: "o que o teste responde e o que ele deixa de fora" }
  - { tema: O WAIS-III por dentro, desc: "14 subtestes, 4 índices e o que cada tarefa exige" }
  - { tema: Aplicar, desc: "condições, início, inversão e interrupção" }
  - { tema: Corrigir passo a passo, desc: "do item ao percentil, com o intervalo de confiança" }
  - { tema: Exercício guiado, desc: "uma correção inteira com tabelas inventadas" }
---

---
layout: secao
title: Quando e por que avaliar
curto: Por que avaliar
objetivo: Ao final desta parte, você consegue dizer que perguntas um teste de inteligência ajuda a responder.
---

---
layout: pergunta
title: Aos 70 anos, seu Antônio conhece cada peça de um motor antigo, mas se enrola com o aplicativo novo do banco. Que dois tipos de inteligência aparecem aí?
resposta: Cristalizada, no conhecimento acumulado sobre motores. Fluida, no problema novo do aplicativo.
---

<!--
Retomada da aula 13. A inteligência cristalizada vem do que se aprendeu com a cultura e a escola. A fluida é usada para resolver problemas novos.
O aplicativo também depende de visão, prática com telas e tempo. Uma única cena não mede inteligência.
Fonte: Neuropsicologia clínica (2017), capítulo 1, funcionamento intelectual.
-->

---

# Quatro pedidos que chegam ao consultório

<Grade :cols="2">
<Cartao rotulo="Escola" titulo="“Ele não acompanha a turma”">

A dificuldade é geral ou aparece só na leitura?

</Cartao>
<Cartao rotulo="Neurologia" titulo="“Vai operar da epilepsia”">

Como a pessoa funciona antes da cirurgia?

</Cartao>
<Cartao rotulo="Família" titulo="“Mãe mudou muito”">

Houve queda em relação ao que ela sempre foi?

</Cartao>
<Cartao rotulo="Serviço social" titulo="“Precisa de apoio para viver só”">

Que limitações intelectuais existem, e quais apoios ajudam?

</Cartao>
</Grade>

O teste entra quando ajuda a responder a **uma pergunta clara**.

<!--
Pergunte à turma o que faltaria em cada caso além do teste: entrevista, história escolar, exames, informação de familiares.
Indicações citadas nos livros: suspeita de deficiência intelectual, dificuldades de aprendizagem, TDAH, superdotação, avaliação antes de cirurgia de epilepsia, demência e doença de Parkinson.
Fonte: Neuropsicologia hoje (2004), p. 74-75. Os pedidos são inventados.
-->

---

# O que o resultado diz, e o que ele não diz

<Grade :cols="2">
<Cartao titulo="Ajuda a dizer" destaque>

- Como a pessoa se saiu **hoje**, frente a pessoas da mesma idade
- Em que tarefas foi melhor ou pior
- Que hipóteses merecem outros testes

</Cartao>
<Cartao titulo="Não diz sozinho">

- A causa de uma dificuldade
- Se a pessoa cuida da casa, do dinheiro e de si
- Criatividade, persistência ou caráter
- O que ela poderá aprender com apoio

</Cartao>
</Grade>

<!--
Situação para discutir: duas pessoas com o mesmo QI. Uma trabalha e paga as contas. A outra depende da irmã para tudo. O número é igual, e a necessidade de apoio é diferente.
Neuropsicologia hoje (2004), p. 71 e 75, lembra que as baterias não pretendem medir toda a inteligência e que relações pessoais, criatividade e humor pesam no desempenho da vida real.
-->

---

# H.M.: inteligência alta, memória perdida

<div class="ds-grid">
<div>

Em 1953, H.M. perdeu parte dos dois lobos temporais mediais em uma cirurgia para epilepsia.

Dez meses depois, seu QI estava **acima da média**. Mesmo assim, ele esquecia uma conversa minutos após tê-la.

**Um QI bom não descarta um problema de memória.**

</div>

<Comparacao
  :quadros="['H.M. após a cirurgia']"
  :linhas="[
    { funcao: 'QI', valores: ['+ Acima da média'] },
    { funcao: 'Linguagem', valores: ['+ Preservada'] },
    { funcao: 'Formar novas lembranças', valores: ['- Gravemente prejudicado'] },
  ]"
/>

</div>

<Fonte>Annese et al., 2014. O caso está na aula 07.</Fonte>

<!--
Retome a aula 07 em um minuto. O ponto aqui é prático: "o QI deu normal" não encerra uma avaliação neuropsicológica.
Annese et al. (2014), Nature Communications: QI acima da média em testes feitos 10 meses após a cirurgia. Neuropsicologia hoje (2004), p. 144, também relata a inteligência preservada.
-->

---

# Um QI baixo não fecha diagnóstico

<div class="ds-grid">
<div>

A deficiência intelectual exige **três coisas juntas**:

1. limitação importante no funcionamento intelectual
2. limitação importante no comportamento adaptativo
3. início no período de desenvolvimento

O teste de inteligência só informa a primeira.

</div>
<div>

<Termo palavra="Comportamento adaptativo">

As habilidades conceituais, sociais e práticas que a pessoa usa no dia a dia: lidar com dinheiro, combinar um encontro, pegar o ônibus.

</Termo>

</div>
</div>

<Fonte>Júlio-Costa et al., em Neuropsicologia: aplicações clínicas, 2016, capítulo 9.</Fonte>

<!--
O capítulo descreve a definição da AAIDD, com início antes dos 18 anos. O comportamento adaptativo se avalia com entrevista, escalas e observação.
Olhar também para o comportamento adaptativo reduz falsos positivos: há quem vá mal no teste e funcione bem no dia a dia.
Não aprofunde diagnóstico hoje. A mensagem é o limite do teste.
-->

---

# O mesmo resultado baixo pode ter muitas origens

| O que se vê | O que verificar antes de falar em inteligência |
|---|---|
| Erra as figuras | Veio sem óculos? |
| Responde "não sei" a tudo | Está com medo, cansado ou sem vontade? |
| Demora nas tarefas com lápis | Tem dor, tremor ou usa remédio que dá sono? |
| Vai mal em vocabulário e contas | Quantos anos estudou? Fala outra língua em casa? |
| Piora no fim da sessão | Quanto tempo já durou a aplicação? |

<!--
Exemplo para contar: um pedreiro com três anos de escola pode errar perguntas escolares e calcular de cabeça a quantidade de cimento de uma laje.
A escolaridade pesa no desempenho, e poucas normas cobrem bem a baixa escolaridade. Fonte: Neuropsicologia clínica (2017), capítulo 1.
Mais de uma sessão pode ser necessária. O manual diz como dividir a aplicação. [preencher: orientação do manual sobre dividir a aplicação em sessões]
-->

---
layout: secao
title: O WAIS-III por dentro
curto: O teste
objetivo: Ao final desta parte, você consegue ligar cada subteste ao índice dele e dizer o que a tarefa exige.
---

---

# A escala é refeita de tempos em tempos

<LinhaDoTempo :itens="[
  { quando: '1939', o_que: 'Wechsler-Bellevue, a primeira escala' },
  { quando: '1955', o_que: 'WAIS' },
  { quando: '1997', o_que: '<strong>WAIS-III</strong>', desc: 'até 89 anos, três subtestes novos e quatro índices' },
  { quando: '2008', o_que: 'WAIS-IV, nos Estados Unidos' },
]" />

Normas envelhecem. Os escores de QI subiram cerca de **2 a 3 pontos por década**: comparar com gente de décadas atrás infla o resultado.

<Fonte>Nascimento e Figueiredo, 2002; Trahan et al., 2014, metanálise.</Fonte>

<!--
David Wechsler trabalhava no Hospital Bellevue, em Nova York. Os testes da época tinham sido feitos para crianças, e o conteúdo não servia bem para adultos (Nascimento e Figueiredo, 2002, p. 603).
Para ele, inteligência é a capacidade global de agir com um propósito, pensar com lógica e lidar bem com o ambiente. Global, e ainda assim formada por capacidades que podem ser examinadas em partes.
O aumento dos escores de uma geração para outra é o efeito Flynn, já citado na aula 13. A metanálise de Trahan et al. (2014) reuniu 285 estudos: 2,31 pontos por década no conjunto e 2,93 nos testes modernos.
Analogia: comparar a altura de um adolescente de hoje com uma tabela muito antiga faria muita gente parecer alta demais.
Entre o WAIS e o WAIS-III houve o WAIS-R, de 1981. Existe também um WAIS-5, posterior ao WAIS-IV.
-->

---

# No Brasil, a versão adotada é o WAIS-III

<div class="ds-grid">
<div>

| | |
|---|---|
| **Versão** | WAIS-III |
| **Adaptação** | Elizabeth do Nascimento, UFMG |
| **Idade** | 16 a 89 anos |
| **Aplicação** | Individual, por psicólogo |
| **SATEPSI** | [preencher: situação e validade] |
| **Editora** | [preencher: editora atual] |

</div>
<div>

<Nota titulo="E o WAIS-IV?">

Existe em outros países. Não encontramos adaptação brasileira publicada.

</Nota>

<Nota tipo="alerta" titulo="Tabela de outro país não resolve">

Folha, manual e tabelas vêm da **mesma edição brasileira**.

</Nota>

</div>
</div>

<Fonte>Nascimento e Figueiredo, 2002; Valentini et al., 2015.</Fonte>

<!--
Na adaptação, a ordem dos itens foi recalculada com brasileiros, itens de cultura local foram trocados e alguns tempos de Cubos e Armar Objetos foram ampliados. Completar Figuras, Vocabulário e Semelhanças passaram a começar em itens anteriores (Nascimento e Figueiredo, 2002). Misturar edições invalida a correção.
Antes da aula, conferir em satepsi.cfp.org.br. A busca oficial pede verificação humana e não foi consultada na preparação. Sites de terceiros trazem o WAIS-III como favorável, mas não substituem a lista do CFP.
A amostra de adaptação teve 788 pessoas da região metropolitana de Belo Horizonte. [preencher: amostra e ano das tabelas da edição em uso]
SATEPSI é o sistema do Conselho Federal de Psicologia que avalia os testes psicológicos.
-->

---

# 14 subtestes, quatro índices

<img src="/aula-14-estrutura.svg" alt="Os 14 subtestes do WAIS-III por índice. Compreensão Verbal: Vocabulário, Semelhanças e Informação. Organização Perceptual: Completar Figuras, Cubos e Raciocínio Matricial. Memória Operacional: Aritmética, Dígitos e Sequência de Números e Letras. Velocidade de Processamento: Códigos e Procurar Símbolos. Fora dos índices: Compreensão, Arranjo de Figuras e Armar Objetos." style="width: 100%; max-height: 345px; object-fit: contain" />

<Fonte>Composição: Valentini et al., 2015. Conferir com o manual brasileiro.</Fonte>

<!--
Deixe o esquema na tela e peça que a turma leia os índices de cima para baixo.
As fontes divergem. Neuropsicologia hoje (2004, p. 73) inclui Compreensão no índice verbal e Armar Objetos no perceptual. A descrição mais recente, de Valentini et al. (2015), deixa os dois fora. [preencher: conferir no manual]
Índice é o resultado de um grupo pequeno de subtestes que tende a variar junto.
-->

---

# Os mesmos subtestes, somados de dois jeitos

<Grade :cols="2">
<Cartao rotulo="Divisão clássica" titulo="Três QIs">

- **QI Verbal**: tarefas respondidas com a fala
- **QI de Execução**: tarefas de ver, montar e copiar
- **QI Total**: os dois juntos

</Cartao>
<Cartao rotulo="Divisão pela análise fatorial" titulo="Quatro índices" destaque>

- **ICV**: compreensão verbal
- **IOP**: organização perceptual
- **IMO**: memória operacional
- **IVP**: velocidade de processamento

</Cartao>
</Grade>

Aritmética conta para o **QI Verbal** e para o índice de **memória operacional**. Uma dificuldade nela mexe nos dois.

<!--
Análise fatorial é um método estatístico que mostra quais tarefas variam juntas.
Analogia: as mesmas compras do mercado podem ser somadas por corredor ou por refeição. Os itens não mudam, o agrupamento muda.
[preencher: manual, quais subtestes entram na soma de cada QI, quais são suplementares e quando um substitui o outro]
A cautela com a leitura isolada dos índices (Valentini et al., 2015) fica para a aula 15.
-->

---

# Compreensão Verbal: o que aprendi e como penso com palavras

| Subteste | Exemplo inventado | O que exige |
|---|---|---|
| **Vocabulário** | "O que quer dizer *remendo*?" | Significado de palavras, memória semântica |
| **Semelhanças** | "Em que um guarda-chuva e um telhado se parecem?" | Raciocínio abstrato, formar conceitos |
| **Informação** | "Em que estado fica o Pelourinho?" | Conhecimentos gerais |

"Os dois protegem da chuva" usa a função em comum. "Os dois molham" fica no concreto.

<Fonte>Funções: Neuropsicologia clínica, 2017, capítulo 1. Os exemplos não são itens do teste.</Fonte>

<!--
Peça à turma três respostas para a pergunta do guarda-chuva e discuta qual é mais abstrata. A pontuação real segue os critérios do manual, não a nossa opinião.
Escolaridade, leitura e cultura pesam muito aqui. Vocabulário costuma resistir mais a lesões e por isso ajuda a estimar o funcionamento anterior (Neuropsicologia hoje, 2004, p. 72; Neuropsicologia clínica, 2017).
-->

---

# Organização Perceptual: pensar com o que vejo

<div class="ds-grid">
<div class="ds-grid" style="gap: var(--ds-space-4); align-items: end">
<img src="/aula-14-figura.svg" alt="Ventilador de mesa com três pás e um espaço vazio no lugar da quarta. Pergunta: o que falta neste ventilador?" style="width: 100%" />
<img src="/aula-14-matriz.svg" alt="Quadro com duas linhas e três colunas de barras. As barras aumentam de uma a três e ficam deitadas na segunda linha. Falta o último quadro, com quatro alternativas." style="width: 100%" />
</div>
<div>

- **Completar Figuras**: achar o detalhe que falta
- **Raciocínio Matricial**: descobrir a regra e completar
- **Cubos**: montar o modelo com cubos, visto na aula 04

Raciocínio Matricial não tem limite de tempo.

</div>
</div>

<Fonte>Figuras inventadas para a aula. Lopes e Wendt, 2012; Neuropsicologia clínica, 2017.</Fonte>

<!--
Deixe a turma resolver. Na matriz, a quantidade de barras cresce da esquerda para a direita e a segunda linha está deitada: a resposta é a C.
Lembre a aula 04: um escore baixo em Cubos não basta para falar em prejuízo espacial. Visão, movimento da mão, planejamento e lentidão também pesam.
Completar Figuras pede percepção visual e atenção ao detalhe. Raciocínio Matricial pede raciocínio fluido com figuras.
Lopes, R. M. F., e Wendt, G. W. (2012), revisão sobre a interpretação do WAIS-III, publicada em revista colombiana e aberta na SciELO, descreve Raciocínio Matricial sem limite de tempo.
-->

---

# Memória Operacional: segurar e mexer ao mesmo tempo

<Grade :cols="3">
<Cartao rotulo="Aritmética" titulo="Conta de cabeça">

"Três pães de 2 reais, pagos com uma nota de 10. Quanto é o troco?"

</Cartao>
<Cartao rotulo="Dígitos" titulo="Repetir números">

Ouvir **6 · 1 · 8** e repetir. Depois, dizer de trás para a frente: **8 · 1 · 6**

</Cartao>
<Cartao rotulo="Sequência de Números e Letras" titulo="Pôr em ordem">

Ouvir **R · 5 · C · 2** e responder **2 · 5 · C · R**

</Cartao>
</Grade>

É o que você faz ao guardar um código do celular enquanto troca de aplicativo.

<Fonte>Exemplos inventados. Descrição das tarefas: Neuropsicologia clínica, 2017, capítulo 1.</Fonte>

<!--
Faça os três ao vivo, sem deixar anotar. Repetir na ordem direta pede sobretudo atenção e retenção curta. Inverter pede manipular o que foi guardado.
Na amostra brasileira do WAIS-III, a mediana foi de cinco dígitos na ordem direta e quatro na inversa, abaixo da amostra dos Estados Unidos (Figueiredo e Nascimento, 2007). É um bom argumento contra usar normas de fora.
Na nota sobre Aritmética: a pessoa também precisa saber fazer a conta.
-->

---

# Velocidade: tarefas fáceis, feitas depressa

<img src="/aula-14-velocidade.svg" alt="Em cima, uma chave liga números a símbolos e uma folha pede para copiar o símbolo de cada número. Embaixo, dois símbolos à esquerda devem ser procurados em um grupo à direita, com a resposta sim marcada." style="width: 100%; max-height: 270px; object-fit: contain" />

**Códigos** pede copiar. **Procurar Símbolos** pede comparar e decidir. Os dois são cronometrados.

<Fonte>Figura inventada para a aula. Funções: Neuropsicologia clínica, 2017; Lopes e Wendt, 2012.</Fonte>

<!--
No exemplo de baixo, o quadrado aparece no grupo da direita: a resposta é sim.
Escreva com a turma a lista do que pode deixar alguém lento sem que o pensamento seja o problema: tremor, dor, remédio, visão, medo de errar, pouca prática com lápis.
-->

---

# Três subtestes ficam fora dos quatro índices

<Grade :cols="3">
<Cartao titulo="Compreensão">

"Por que as cidades têm faixa de pedestre?"

Julgamento e regras sociais.

</Cartao>
<Cartao titulo="Arranjo de Figuras">

Ordenar cartões: acordar, tomar café, sair de casa.

Sequência lógica de uma história.

</Cartao>
<Cartao titulo="Armar Objetos">

Montar um quebra-cabeça sem ver o modelo.

Partir das peças para chegar ao todo.

</Cartao>
</Grade>

Eles ainda informam sobre a pessoa e fazem parte das escalas Verbal ou de Execução.

<Fonte>Exemplos inventados. Funções: Neuropsicologia clínica, 2017; Neuropsicologia hoje, 2004, p. 72-73.</Fonte>

<!--
Compreensão está na escala Verbal. Arranjo de Figuras e Armar Objetos estão na de Execução (Nascimento e Figueiredo, 2002).
[preencher: manual, situação de Armar Objetos no cálculo dos QIs]
Saber dizer o que se deve fazer em uma situação social não garante fazer.
-->

---

# Lesões diferentes baixam índices diferentes

<div class="ds-grid">

<Cerebro :areas="[44, 45, 9, 46, 40]" descricao="Vista lateral com o giro frontal inferior, o frontal médio e o parietal inferior em azul." />

<div>

Estudo com **241 pessoas** com lesão focal:

- **Compreensão Verbal**: frontal inferior **esquerdo**
- **Memória Operacional**: frontal e parietal **esquerdos**
- **Organização Perceptual**: parietal **direito**
- **Velocidade**: nenhum lugar único

</div>
</div>

<Fonte>Gläscher et al., 2009. Mapa: Atlas ZscorePro, áreas aproximadas.</Fonte>

<!--
O desenho mostra um só lado e serve para os dois hemisférios. As áreas pintadas são uma aproximação das regiões descritas no resumo do artigo, sem reproduzir o mapa dele.
A velocidade depende de muitas regiões e das conexões entre elas. Por isso é comum ela cair em quadros variados.
A relação vale para grupos. Ela não autoriza deduzir onde está a lesão de uma pessoa a partir de um índice baixo.
-->

---
layout: secao
title: Aplicar do jeito padronizado
curto: Aplicar
objetivo: Ao final desta parte, você consegue explicar para que servem as regras de início, inversão e interrupção.
---

---

# Mesma prova, mesma régua

<div class="ds-grid">
<div>

A tabela mostra como outras pessoas foram **naquela** tarefa, com **aquela** instrução e **aquele** tempo.

Se você dá uma dica, a pessoa fez outra prova. A tabela deixa de servir.

É como cronometrar uma corrida de 100 metros e deixar um corredor largar 10 metros à frente.

</div>
<div>

<Nota titulo="Antes de começar">

- Sala silenciosa, boa luz e mesa livre
- Material, cronômetro e folha na ordem
- Óculos e aparelho auditivo em uso
- Pessoa descansada, alimentada e informada
- Tempo suficiente, com pausas

</Nota>

</div>
</div>

<!--
Quanto demora? O manual original fala em 60 a 90 minutos, e pessoas com quadros neurológicos ou psiquiátricos muitas vezes passam de 100 minutos (Coutinho e Nascimento, 2010). Na amostra brasileira de adaptação, a média foi de 120 minutos (Nascimento e Figueiredo, 2002).
Adaptar para uma pessoa com deficiência é possível, desde que haja estudo e que a adaptação seja registrada. Exemplo brasileiro: a escala verbal adaptada para pessoas cegas (Nascimento e Flores-Mendoza, 2007).
-->

---

# Os itens sobem como uma escada

<img src="/aula-14-regras.svg" alt="Doze itens em ordem de dificuldade. A aplicação começa no item 3. Os itens 1 e 2 ganham crédito sem aplicação. Se o item 3 ou o 4 falhar, volta-se para o 2 e o 1. Depois de três zeros seguidos, nos itens 8, 9 e 10, a aplicação para." style="width: 100%; max-height: 215px; object-fit: contain" />

<Grade :cols="3">
<Cartao titulo="Início">

Poupa o que é fácil demais.

</Cartao>
<Cartao titulo="Inversão">

Volta para itens mais fáceis.

</Cartao>
<Cartao titulo="Interrupção">

Evita uma fila de fracassos.

</Cartao>
</Grade>

<Fonte>Exemplo inventado. Cada subteste tem as suas regras no manual.</Fonte>

<!--
Leia o esquema da esquerda para a direita. Cada número dentro do quadrado é a nota do item.
Pergunta para a turma: você passou da interrupção por engano e a pessoa acertou o item seguinte. Esse ponto entra na soma? Não. Anote como observação, porque o grupo de comparação também parou ali.
O crédito parte de uma suposição: quem acerta os itens iniciais com folga acertaria também os mais fáceis.
[preencher: manual, item inicial, regra de inversão e de interrupção de cada subteste]
-->

---

# Durante a aplicação: três tarefas ao mesmo tempo

<Grade :cols="3">
<Cartao rotulo="1" titulo="Falar o que está escrito">

A instrução vai como o manual manda, palavra por palavra.

</Cartao>
<Cartao rotulo="2" titulo="Pedir mais, sem ajudar">

Resposta vaga pede pergunta neutra: "Explique um pouco mais."

</Cartao>
<Cartao rotulo="3" titulo="Escrever tudo">

A resposta literal, o tempo e o que a pessoa fez.

</Cartao>
</Grade>

Quando a pessoa perguntar "acertei?", valorize o esforço: "Você está se dedicando. Vamos continuar."

<!--
Erros vistos em aplicação feita por estudantes de pós-graduação: mudar a instrução, não pedir esclarecimento quando era preciso e não anotar a resposta literal. Em Dígitos, errar o ritmo de um número por segundo (Roberts e Davis, 2015, com o WAIS-IV).
Perguntas neutras permitidas: [preencher: formas previstas no manual].
Dramatize em dupla: um responde de modo vago e o outro pede esclarecimento sem dar pista.
-->

---
layout: secao
title: Corrigir passo a passo
curto: Corrigir
objetivo: Ao final desta parte, você consegue pôr em ordem os seis passos da correção e dizer o que cada um produz.
---

---

# A correção tem seis passos, nesta ordem

<img src="/aula-14-fluxo.svg" alt="Fluxo da correção em seis passos: conferir cada item, somar o bruto do subteste, converter em ponderado pela tabela da idade, somar os ponderados por escala e índice, converter em QI e índice pela tabela da soma, situar na população com percentil e intervalo." style="width: 100%; max-height: 312px; object-fit: contain" />

Nas caixas escuras, você consulta uma **tabela do manual**.

<!--
Este é o esquema da aula. Peça que a turma copie. Ele volta na aula 15.
São duas somas e duas conversões, entre uma conferência no começo e uma localização no fim.
Fluxo geral dos livros: os brutos viram ponderados e a soma dos ponderados gera os QIs (Neuropsicologia clínica, 2017, capítulo 1).
-->

---

# Passo 1: conferir cada item

<img src="/aula-14-passo-1.svg" alt="Etapa atual: itens" style="width: 100%" />

"Em que um guarda-chuva e um telhado se parecem?"

| Resposta | Pontos, em um critério inventado |
|---|---|
| "Servem para proteger da chuva" | 2 |
| "Ficam em cima da gente" | 1 |
| "Um é de pano, o outro é de telha" | 0 |

Vale o **critério do manual**. Achar a resposta simpática não dá ponto.

<!--
As tarefas verbais são as que mais geram dúvida. Os erros se concentram em Vocabulário, Semelhanças e Compreensão (Roberts e Davis, 2015, revisando estudos anteriores).
Confira também se a regra de inversão e a de interrupção foram seguidas antes de somar.
[preencher: critérios de pontuação do manual, para consulta em sala com o material original]
-->

---

# Passo 2: somar o bruto

<img src="/aula-14-passo-2.svg" alt="Etapa atual: bruto" style="width: 100%" />

<div class="ds-grid">
<div>

<Termo palavra="Escore bruto">

O total de pontos do subteste, antes de qualquer comparação.

</Termo>

</div>
<div>

**Entram na soma**

- os pontos dos itens aplicados
- o crédito dos iniciais não aplicados
- o bônus por rapidez, quando existe

**Não entra** o que veio após a interrupção.

</div>
</div>

<Nota tipo="alerta" titulo="Cuidado">

Bruto 20 em um subteste e bruto 40 em outro **não se comparam**.

</Nota>

<!--
Cada subteste tem um máximo diferente. Exemplo do dia a dia: 8 acertos em uma prova de 10 questões e 20 acertos em uma de 50.
No WAIS-III, Arranjo de Figuras, Aritmética, Cubos e Armar Objetos têm bônus por tempo (Nascimento e Figueiredo, 2002).
[preencher: manual, bruto máximo de cada subteste]
-->

---

# Passo 3: do bruto ao ponderado, pela idade

<img src="/aula-14-passo-3.svg" alt="Etapa atual: ponderado" style="width: 100%" />

<div class="ds-grid">
<div>

<Termo palavra="Escore ponderado">

O bruto traduzido para uma régua comum a todos os subtestes, com **média 10** e **desvio-padrão 3**.

</Termo>

</div>
<div>

1. Calcule a idade **no dia da aplicação**
2. Abra a tabela dessa **faixa de idade**
3. Ache o bruto na **coluna do subteste**
4. Leia o ponderado na linha

Agora dá para comparar um subteste com outro.

</div>
</div>

<!--
Analogia: converter dólar, euro e peso em reais para saber onde se gastou mais.
Calcule a idade com data de nascimento e data de aplicação, no papel. Erro de cálculo da idade aparece na lista de erros dos estudos (Roberts e Davis, 2015).
[preencher: faixas de idade das tabelas da edição em uso]
-->

---

# Passos 4 e 5: somar e converter de novo

<img src="/aula-14-passo-4.svg" alt="Etapas atuais: somas e compostos" style="width: 100%" />

<div class="ds-grid">
<div>

**Passo 4.** Some os **ponderados** por índice e por escala.

Para o ICV, por exemplo, são três.

**Passo 5.** Leve cada soma à **tabela dela** e leia o QI ou o índice.

</div>
<div>

<Termo palavra="Escore composto">

O resultado de vários subtestes em um só número. Tem **média 100** e **desvio-padrão 15**.

</Termo>

</div>
</div>

<Nota tipo="alerta" titulo="Dois erros clássicos">

Somar brutos. Tirar a média dos índices para achar o QI Total.

</Nota>

<!--
O QI Total tem tabela própria. A média dos índices não dá o mesmo resultado, porque os índices têm números diferentes de subtestes e nem todos os subtestes estão neles.
Some duas vezes, de preferência uma de cima para baixo e outra de baixo para cima.
[preencher: manual, soma de cada QI, subtestes que podem substituir outros e o que fazer quando falta um subteste]
-->

---

# Passo 6: três réguas para a mesma posição

<img src="/aula-14-escalas.svg" alt="Curva normal com três réguas alinhadas. Ponderados 1, 4, 7, 10, 13, 16 e 19 correspondem a QI ou índice 55, 70, 85, 100, 115, 130 e 145 e a percentis 0,1, 2, 16, 50, 84, 98 e 99,9. No centro estão 68% das pessoas." style="width: 100%; max-height: 265px; object-fit: contain" />

**Percentil 16**: a pessoa foi igual ou melhor que cerca de 16 em cada 100 da mesma idade. Não quer dizer 16% de acertos.

<Fonte>Curva normal: Neuropsicologia: aplicações clínicas, 2016, capítulo 13. Percentis arredondados.</Fonte>

<!--
Leia na vertical: ponderado 7, composto 85 e percentil 16 marcam a mesma posição, um desvio-padrão abaixo da média.
Crawford e Garthwaite (2009) defendem relatar sempre o percentil, porque ele diz diretamente se o resultado é comum ou raro.
O percentil estica no meio e encolhe nas pontas. Do composto 100 ao 85 são 34 pontos de percentil. Do 70 ao 55 são cerca de 2.
-->

---

# Todo resultado é uma faixa

<img src="/aula-14-passo-6.svg" alt="Etapa atual: percentil e intervalo de confiança" style="width: 100%" />

<div class="ds-grid">
<div>

Suba três vezes na mesma balança: 70,2, 69,9 e 70,4. O seu peso não mudou. A medida oscila.

Com o teste acontece o mesmo, por sono, sorte, humor e pela própria correção.

</div>
<div>

<Termo palavra="Intervalo de confiança">

A faixa em torno do escore obtido que leva em conta o erro de medida. Costuma-se usar 95% de confiança.

</Termo>

</div>
</div>

No laudo, escreva a faixa junto do número: "índice 91, com intervalo de 95% entre 84 e 98".

<Fonte>Neuropsicologia: aplicações clínicas, 2016, capítulo 13. Os números do exemplo são inventados.</Fonte>

<!--
O tamanho da faixa depende da precisão da medida: teste mais preciso, faixa mais estreita.
[preencher: manual, tabela com o intervalo de confiança de cada QI e índice]
O percentil também pode vir com intervalo (Crawford e Garthwaite, 2009).
-->

---

# Freddie Lee Hall: uma vida em torno de um ponto

Na Flórida, quem tivesse QI **acima de 70** não podia apresentar outras provas de deficiência intelectual. Hall, condenado à morte, obteve **71**.

Em 2014, a Suprema Corte dos Estados Unidos decidiu que esse corte rígido ignora o **erro de medida**.

<img src="/aula-14-intervalo.svg" alt="Régua de QI de 60 a 78. O corte da lei está em 70. O escore obtido foi 71, com faixa de 95% de confiança entre 66 e 76, que atravessa o corte." style="width: 100%; max-height: 205px; object-fit: contain" />

<Fonte>Hall v. Florida, 572 U.S. 701 (2014), texto da decisão.</Fonte>

<!--
A faixa atravessa o corte: obter 71 não prova que a pessoa está acima de 70.
A própria decisão explica que um QI de 71 costuma corresponder a uma faixa de 66 a 76, com 95% de confiança.
Hall passou por nove avaliações em 40 anos, com resultados de 60 a 80, segundo a decisão. O tribunal da sentença só considerou os que iam de 71 a 80.
A decisão não disse que Hall tinha deficiência intelectual. Ela garantiu que ele pudesse apresentar outras provas, inclusive sobre o comportamento adaptativo.
O tema é pesado. O ponto para a aula é que um número lido sem margem pode decidir uma vida.
-->

---

# O mesmo protocolo nas mãos de 38 pessoas

<div class="ds-grid">
<div>

19 psicólogos e 19 estudantes corrigiram os **mesmos** dois protocolos do WAIS-III.

Em um deles, a diferença entre o maior e o menor QI encontrado chegou a:

| Escore | Diferença |
|---|---|
| QI Verbal | 25 pontos |
| QI de Execução | 22 pontos |
| QI Total | 11 pontos |

</div>
<div>

**Acertaram o QI Total exato**

- Psicólogos: 42%
- Estudantes: 32%

Os dois grupos estavam **confiantes** na própria correção.

<Nota titulo="O que fazer">

Conferir tudo de novo e, se puder, pedir uma segunda correção.

</Nota>

</div>
</div>

<Fonte>Ryan e Schnakenberg-Ott, 2003.</Fonte>

<!--
Os percentuais são dos dois protocolos juntos: 42,1% e 31,6%. A maioria dos QIs Totais ficou perto do valor certo: 89,5% dos psicólogos e 76,3% dos estudantes caíram dentro de um erro-padrão de medida.
Hopwood e Richard (2005) acharam que quem se dizia mais hábil cometia mais erros. A amostra era pequena.
Styck e Walsh (2016), em metanálise das escalas Wechsler: em média, 73,1% dos QIs Totais mudaram por causa de erros do examinador.
-->

---

# Onde a correção costuma falhar

| Passo | Erro | Como prevenir |
|---|---|---|
| **Itens** | Dar pontos a uma resposta duvidosa | Reler o critério, sem confiar na memória |
| **Bruto** | Esquecer o crédito dos itens iniciais | Marcar o crédito na folha |
| **Ponderado** | Usar a tabela de outra idade | Escrever a idade no alto da folha |
| **Soma** | Incluir subteste que não pertence ao índice | Riscar as casas que não entram |
| **Composto** | Ler a linha ou a coluna vizinha | Usar uma régua sobre a tabela |
| **Relato** | Escrever só o número | Anotar percentil e intervalo |

<!--
Os tipos de erro vêm de Roberts e Davis (2015), que revisam estudos com as escalas Wechsler: pontuação de respostas, regra de inversão, cálculo da idade, conversão e soma. As formas de prevenir são orientação de aula.
Um programa de correção elimina a soma e a leitura da tabela. Ele não percebe um item mal pontuado nem uma idade digitada errada.
-->

---
layout: secao
title: Exercício guiado
curto: Exercício
objetivo: Ao final desta parte, você consegue fazer uma correção completa, do item ao percentil.
---

---

# A Miniescala de Treino, inventada para esta aula

<div class="ds-grid">
<div>

**Subtestes inventados**

- **Verbal**: Palavras e Pares
- **Visual**: Montagem e Séries
- **Total**: os quatro

**Regras inventadas de Palavras**

- Cada item vale 0, 1 ou 2
- Início no 3, parada após 3 zeros
- Nota 2 no 3 e no 4 dá **2 pontos de crédito** em cada item inicial

</div>
<div>

<Nota tipo="alerta" titulo="Tudo aqui é fictício">

A escala, a pessoa, as regras e as tabelas foram criadas para treinar o procedimento. **Nada disso serve para avaliar alguém.**

</Nota>

**Lúcia, 47 anos**, também é inventada. Ela já respondeu a tudo. Falta corrigir.

</div>
</div>

<!--
Trabalho em duplas, 15 a 20 minutos. Uma pessoa calcula, a outra confere. Depois trocam.
Peça que escrevam o fluxo dos seis passos na folha antes de começar.
Os nomes dos subtestes foram escolhidos para não coincidir com os do WAIS-III.
-->

---

# Fictício · A folha de Lúcia, 47 anos

**Palavras**

| Item | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Pontos** | não aplicado | não aplicado | 2 | 2 | 1 | 2 | 1 | 0 | 0 | 0 | | |

**Os outros três já estão somados**

| Pares | Montagem | Séries |
|---|---|---|
| bruto 9 | bruto 11 | bruto 8 |

**Passos 1 e 2.** Qual é o bruto de Palavras?

<Fonte>Dados inventados para treino.</Fonte>

<!--
Dê dois minutos. Não corrija ainda: o erro mais provável é esquecer o crédito, e ele fica mais claro se aparecer em sala.
-->

---
layout: pergunta
title: "Fictício: qual é o bruto de Palavras?"
instrucao: Faça a soma antes de ver.
resposta: "12. São 8 pontos dos itens aplicados e 4 de crédito pelos itens 1 e 2. Quem achou 8 esqueceu o crédito."
---

<!--
2 + 2 + 1 + 2 + 1 = 8. Os itens 3 e 4 tiveram nota máxima, então valem os 4 pontos de crédito.
-->

---

# Fictício · Do bruto ao ponderado

<div class="ds-grid ds-small" style="align-items: start">
<div>

**Tabela inventada: 30 a 44 anos**

| Pond. | Palavras | Pares | Montagem | Séries |
|---|---|---|---|---|
| **7** | 10-11 | 7 | 11-12 | 8 |
| **8** | 12-13 | 8 | 13 | 9 |
| **9** | 14-15 | 9-10 | 14-15 | 10-11 |
| **10** | 16-17 | 11 | 16-17 | 12 |

</div>
<div>

**Tabela inventada: 45 a 59 anos**

| Pond. | Palavras | Pares | Montagem | Séries |
|---|---|---|---|---|
| **7** | 8-9 | 5-6 | 9-10 | 6-7 |
| **8** | 10-11 | 7 | 11-12 | 8 |
| **9** | 12-13 | 8 | 13 | 9 |
| **10** | 14-15 | 9-10 | 14-15 | 10-11 |

</div>
</div>

**Passo 3.** Converta os quatro brutos. **Passo 4.** Some: Verbal, Visual e Total.

<Fonte>Números inventados. Não vêm de nenhum teste e não servem para avaliar ninguém.</Fonte>

<!--
Lembrete para o quadro: Lúcia tem 47 anos. Brutos: Palavras 12, Pares 9, Montagem 11, Séries 8.
Não aponte a tabela certa. Escolher a tabela faz parte do exercício.
-->

---

# Fictício · Da soma ao composto

<div class="ds-grid ds-small" style="align-items: start">
<div>

**Índices Verbal e Visual** (2 subtestes)

| Soma | Composto | Percentil | IC 95% |
|---|---|---|---|
| **14** | 82 | 12 | 73-91 |
| **16** | 88 | 21 | 79-97 |
| **17** | 91 | 27 | 82-100 |
| **19** | 97 | 42 | 88-106 |

</div>
<div>

**Total** (4 subtestes)

| Soma | Composto | Percentil | IC 95% |
|---|---|---|---|
| **31** | 83 | 13 | 76-90 |
| **33** | 87 | 19 | 80-94 |
| **35** | 91 | 27 | 84-98 |
| **37** | 95 | 37 | 88-102 |

</div>
</div>

**Passo 5.** Leia os três compostos. **Passo 6.** Anote percentil e intervalo.

<Fonte>Trecho de uma tabela inventada. IC 95% é o intervalo de confiança de 95%.</Fonte>

<!--
Quem usou a tabela de idade errada também acha um resultado possível nestas tabelas. Erro de correção raramente avisa.
Repare que o intervalo do Total é mais estreito que o dos índices: aqui, mais tarefas deram uma medida mais precisa.
-->

---
layout: pergunta
title: "Fictício: quais são os três resultados de Lúcia?"
instrucao: Compare com a sua dupla e refaça o passo em que vocês divergirem.
resposta: "Ponderados 9, 10, 8 e 8. Verbal: soma 19, composto 97. Visual: soma 16, composto 88. Total: soma 35, composto 91, percentil 27, intervalo de 84 a 98."
---

<!--
Verbal 97: percentil 42, intervalo de 88 a 106. Visual 88: percentil 21, intervalo de 79 a 97.
A média dos dois índices daria 92,5, e o Total é 91. Aproveite para lembrar que o Total sai da tabela própria.
Não interprete a diferença entre os índices agora. Esse é o tema da aula 15.
-->

---

# Fictício · A tabela errada tirou oito pontos

<img src="/aula-14-idade.svg" alt="O mesmo bruto 12 vira ponderado 9 na tabela de 45 a 59 anos e ponderado 8 na tabela de 30 a 44 anos." style="width: 100%; max-height: 180px; object-fit: contain" />

| Tabela usada | Verbal | Visual | Total |
|---|---|---|---|
| **45 a 59 anos** (certa) | 97 | 88 | **91** |
| **30 a 44 anos** (errada) | 91 | 82 | **83** |

<Fonte>Números inventados para treino.</Fonte>

<!--
Nenhuma resposta de Lúcia mudou. Os oito pontos vieram de quem corrigiu.
Conta com a tabela errada: ponderados 8, 9, 7 e 7. Verbal 17, Visual 14, Total 31.
Pergunte à turma: em que decisões da vida de uma pessoa esses oito pontos poderiam pesar?
-->

---
layout: pergunta
title: Escreva de memória os seis passos da correção, na ordem.
resposta: Conferir os itens, somar o bruto, converter em ponderado pela idade, somar os ponderados, converter em QI e índice, situar com percentil e intervalo.
---

<!--
Peça que troquem as folhas e corrijam entre si. Quem deixou a idade de fora deve marcar o passo 3.
-->

---
layout: fecho
title: O que fica
pontos:
  - O teste responde a uma pergunta clara e não substitui a história da pessoa
  - "O WAIS-III tem 14 subtestes, e 11 deles formam quatro índices"
  - Bruto só se compara depois da tabela da idade
  - Todo escore é uma faixa, e toda correção merece ser conferida
proximo: "Inteligência: correção (continuação) e estudo de caso"
---

<!--
Peça que tragam para a próxima aula o fluxo dos seis passos copiado à mão.
-->
