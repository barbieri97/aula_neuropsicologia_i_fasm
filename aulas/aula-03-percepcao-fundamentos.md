---
theme: none
title: "Percepção: fundamentos teóricos e bases neurobiológicas"
info: Da sensação ao reconhecimento, as vias ventral e dorsal, e o que as agnosias, a ataxia óptica e a visão cega ensinam sobre o ver.
colorSchema: light
download: true
layout: capa
kicker: Neuropsicologia I · FASM
subtitle: Como o cérebro transforma luz em objetos, lugares e ações
meta: Aula 03 · Prof. André Peres Barbieri
---

---
layout: roteiro
title: Roteiro
itens:
  - { tema: Construir o que se vê, desc: "sensação, percepção, Gestalt, constância e ilusões" }
  - { tema: Da retina ao córtex, desc: "o caminho do sinal, L.M. e a visão cega" }
  - { tema: Duas vias visuais, desc: "ventral e dorsal, a paciente D.F. e a revisão do modelo" }
  - { tema: Quando a percepção falha, desc: "agnosias, síndrome de Bálint, espaço e outros sentidos" }
---

---
layout: secao
title: Construir o que se vê
curto: Construção
objetivo: Ao final desta parte, você consegue separar sensação de percepção e mostrar, com um exemplo, que perceber é interpretar.
---

---

# Achar alguém na rodoviária lotada

Você procura sua mãe no desembarque. A luz é ruim, metade das pessoas está de costas e ninguém para. Mesmo assim, você a reconhece de longe.

<Grade :cols="3">
<Cartao rotulo="Primeiro" titulo="Separar">

O que é pessoa e o que é fundo?

</Cartao>
<Cartao rotulo="Depois" titulo="Agrupar">

Casaco, mala e andar pertencem à mesma pessoa.

</Cartao>
<Cartao rotulo="Por fim" titulo="Comparar">

Isso combina com o que eu sei sobre a minha mãe.

</Cartao>
</Grade>

<!--
Peça à turma outras situações: achar o próprio carro no estacionamento, a mochila na esteira, um amigo no bloco de carnaval.
As três operações voltam na aula: figura-fundo e agrupamento agora; comparação com o conhecimento nas agnosias.
A divisão em três passos é didática. No cérebro, elas se sobrepõem.
-->

---

# Sentir é captar; perceber é interpretar

<Grade :cols="2">
<Cartao titulo="Sensação">

O órgão do sentido capta um estímulo e o transforma em sinal nervoso.

**No dia a dia:** a catarata deixa a imagem embaçada.

</Cartao>
<Cartao titulo="Percepção" destaque>

O cérebro organiza e interpreta esse sinal.

**No dia a dia:** de óculos novos, a pessoa vê as prateleiras e não acha o café que está na frente dela.

</Cartao>
</Grade>

<Nota titulo="Na avaliação">

Antes de falar em déficit perceptivo, confira a visão: óculos, catarata, campo visual.

</Nota>

<Fonte>Dumard, <em>Neuropsicologia</em>, p. 38; <em>Neuropsicologia clínica</em>, seção “Funções visuoperceptivas”</Fonte>

<!--
Dumard (p. 38) define sensação como a atividade que leva ao cérebro informações do meio e do organismo, e percepção como captar e depois processar os estímulos. Ela divide as sensações em interoceptivas (fome), proprioceptivas (posição do corpo) e exteroceptivas (órgãos dos sentidos).
Neuropsicologia clínica (2017), seção "Funções visuoperceptivas", separa processos visuais primários, perceptivos e associativos. Essa divisão organiza a parte 4.
Não achar o café também pode ser problema de atenção. A queixa sozinha não decide: é preciso avaliar.
-->

---

# O mesmo vestido, duas cores

Em 2015, a foto de um vestido dividiu a internet: **azul e preto** ou **branco e dourado**?

<div class="ds-grid">
<div>

- A foto é a mesma. O sinal que chega ao olho também.
- O cérebro desconta a luz do ambiente para estimar a cor do objeto.
- Pessoas diferentes parecem supor luzes diferentes.

</div>
<div>

<Nota titulo="Hipótese dos autores">

Supor luz azulada, como a do céu, leva a branco e dourado. Supor luz amarelada, como a de uma lâmpada, leva a azul e preto.

</Nota>

</div>
</div>

<Fonte>Lafer-Sousa, Hermann e Conway, <em>Current Biology</em>, 2015</Fonte>

<!--
Pergunte quem viu cada versão. A foto tem direitos autorais, por isso não está no slide; dá para buscar por "the dress" ao vivo.
Lafer-Sousa et al. (2015, resumo) perguntaram a 1.401 pessoas. A maioria disse azul/preto ou branco/dourado, e algumas disseram azul/marrom. Com pistas claras de iluminação, os autores conseguiram inverter a cor percebida. A explicação pela luz suposta é hipótese dos autores.
-->

---

# A percepção corre nos dois sentidos

<img src="/aula-03-dois-sentidos.svg" alt="Fluxo com quatro etapas: olhos, córtex visual, áreas associativas e conhecimento. Uma seta contínua vai da esquerda para a direita, de baixo para cima; uma seta tracejada volta, de cima para baixo." style="width: 100%; max-height: 310px; margin-top: 1rem" />

<Fonte>Gregory, <em>Phil. Trans. R. Soc. B</em>, 1997; Bar e colaboradores, <em>PNAS</em>, 2006</Fonte>

<!--
De baixo para cima: bottom-up, ou ascendente. De cima para baixo: top-down, ou descendente.
Exemplo: ler a letra ruim da receita. A tinta dá o traço; saber que é remédio dá os candidatos.
Bar et al. (2006, resumo): no reconhecimento de objetos, a atividade no córtex orbitofrontal esquerdo apareceu cerca de 50 ms antes da atividade nas áreas temporais de reconhecimento. A proposta é que uma versão borrada da imagem gera um primeiro palpite.
Gregory (1997) retoma Helmholtz: a imagem na retina é ambígua, e a percepção é uma inferência inconsciente. Rao e Ballard (1999) deram forma computacional a essa ideia, com áreas superiores que enviam previsões e áreas iniciais que devolvem o erro.
-->

---
layout: figura
imagem: /aula-03-contexto.svg
alt: Em cima, um desenho entre as letras A e C, lido como B. Embaixo, o mesmo desenho entre os números 12 e 14, lido como 13.
legenda: O desenho do meio é o mesmo nas duas linhas.
---

# O contexto decide o que você lê

Entre **A** e **C**, é um B.

Entre **12** e **14**, é um 13.

O traço não mudou. Mudou a **expectativa** com que você chegou a ele.

<!--
Mostre a figura e peça que leiam em voz alta antes de comentar. Desenho nosso; a demonstração com B e 13 é clássica em psicologia da percepção.
Ligação com a clínica: em uma avaliação, dizer "agora vou mostrar animais" muda o desempenho, porque dá contexto. Por isso a instrução do teste não pode ser improvisada.
-->

---

# O cérebro agrupa antes de você decidir

<img src="/aula-03-gestalt.svg" alt="Quatro painéis. Proximidade: pontos formam três colunas. Semelhança: círculos e quadrados formam faixas. Boa continuidade: duas linhas se cruzam. Fechamento: três círculos recortados sugerem um triângulo." style="width: 100%; max-height: 310px; margin-top: 1rem" />

<Fonte>Wagemans e colaboradores, <em>Psychological Bulletin</em>, 2012. Desenhos próprios.</Fonte>

<!--
Exemplos do cotidiano. Proximidade: os espaços entre as palavras. Semelhança: o uniforme de cada time em campo. Continuidade: seguir um fio no meio dos outros. Fechamento: a placa coberta por galhos que ainda se lê.
Wertheimer (1912) costuma ser tomado como início da Gestalt, e os princípios de agrupamento são do artigo de 1923. A regra geral é a da Prägnanz, a organização mais simples que as condições permitem (Wagemans et al., 2012).
O triângulo do painel 4 é o de Kanizsa: não há contorno desenhado entre os círculos.
A mesma revisão aponta problemas da Gestalt clássica: os princípios descrevem bem, e explicam pouco.
-->

---
layout: figura
imagem: /aula-03-figura-fundo.svg
alt: Figura ambígua em azul-escuro e claro. A parte clara do meio forma um vaso, e as partes escuras dos lados formam dois perfis de rosto.
legenda: Desenho próprio, no modelo da figura de Edgar Rubin (1915).
---

# Uma parte vira figura, o resto vira fundo

Você vê um vaso ou dois rostos?

As duas leituras se alternam. A borda parece pertencer a quem é **figura**, e o fundo perde a forma.

**No dia a dia:** a roupa camuflada funciona porque atrapalha essa separação.

<!--
Pergunte quem viu primeiro os rostos e quem viu o vaso. Depois peça que tentem ver os dois ao mesmo tempo.
Wagemans et al. (2012): a organização figura-fundo depende de pistas da imagem, e também sofre influência da experiência e da atenção.
-->

---
layout: figura
imagem: /aula-03-constancia.svg
alt: Corredor em perspectiva com duas silhuetas de mesmo tamanho. A que está no fundo do corredor parece maior.
legenda: As duas silhuetas têm a mesma altura no slide.
lado: esquerda
---

# O tamanho percebido leva em conta a distância

Um ônibus se afasta, e a imagem dele na retina encolhe. Você não acha que ele diminuiu: isso é **constância perceptiva**.

No desenho, a mesma regra engana: ao fundo, a silhueta parece maior.

Até a área visual primária (V1) acompanha o tamanho **percebido**.

<Fonte>Murray, Boyaci e Kersten, <em>Nature Neuroscience</em>, 2006 (ressonância funcional)</Fonte>

<!--
Meça as duas silhuetas com um papel na tela.
Há constância também de forma (a porta aberta continua retangular) e de cor (a camisa branca continua branca à sombra). O vestido foi um caso em que a constância de cor deu resultados diferentes.
Murray et al. (2006, resumo): dois objetos com o mesmo ângulo visual ativam extensões diferentes de V1 quando um parece mais distante e maior.
-->

---
layout: figura
imagem: /aula-03-muller-lyer.svg
alt: Duas linhas horizontais de mesmo comprimento. A de cima tem pontas voltadas para dentro e parece mais curta; a de baixo tem pontas abertas e parece mais longa.
legenda: Ilusão de Müller-Lyer. As linhas tracejadas mostram a mesma medida.
---

# Saber que é ilusão não a desfaz

As duas linhas têm o mesmo comprimento. Mesmo depois de medir, a de baixo parece maior.

Para Gregory, as ilusões revelam as **regras** que a percepção usa e mostram que ela funciona em parte separada do que sabemos.

**Outro exemplo:** o lado oco de uma máscara parece um rosto para fora.

<!--
Gregory (1997) distingue ilusões de causa física (a miragem) das cognitivas. Nestas, um conhecimento que costuma funcionar é aplicado onde não cabe. Na máscara oca, o conhecimento é específico: rostos quase nunca são ocos.
Ele também avisa que muitas ilusões não têm explicação estabelecida. Não apresente a de Müller-Lyer como resolvida.
Ponte para a clínica: ilusão é um funcionamento comum da percepção. Alucinação é perceber sem o estímulo correspondente.
-->

---
layout: pergunta
title: Uma senhora enxerga bem de óculos, mas não encontra as chaves em uma gaveta cheia. O problema é de sensação ou de percepção?
resposta: A sensação parece preservada. A dificuldade pode estar em separar figura e fundo, que é percepção, ou na atenção. É preciso avaliar.
---

<!--
Aceite "percepção" e "atenção", desde que a pessoa justifique. O ponto é não parar na queixa "não estou enxergando".
-->

---
layout: secao
title: Da retina ao córtex
curto: Retina ao córtex
objetivo: Ao final desta parte, você consegue seguir o sinal visual até V1 e explicar o que se perde em cada ponto.
---

---
layout: figura
imagem: /aula-03-via-visual.svg
alt: Esquema visto de cima. O sinal de cada metade do campo visual sai das duas retinas, cruza em parte no quiasma, passa pelo tálamo e chega ao córtex visual primário do hemisfério oposto.
legenda: Esquema próprio, visto de cima e sem escala.
---

# Cada metade do campo vai para o lado oposto

O que está à sua **esquerda** chega ao hemisfério **direito**, e vice-versa.

O cruzamento separa metades do **campo visual**, e não olhos: cada hemisfério recebe sinal dos dois olhos.

**V1** é o córtex visual primário, a área 17 de Brodmann.

<Fonte><em>Neuropsicologia clínica</em>, seção “Lobo occipital”; Santos, Bueno e Andrade, <em>Neuropsicologia hoje</em>, p. 55–56</Fonte>

<!--
Caminho: retina, nervo óptico, quiasma, trato óptico, corpo geniculado lateral do tálamo, radiação óptica, V1.
Acompanhe uma cor de cada vez no esquema. No azul-escuro, o campo esquerdo cai na metade direita das duas retinas e termina no hemisfério direito.
Neuropsicologia clínica (2017), "Córtex visual primário": a área 17 recebe informações dos dois olhos e representa o hemicampo oposto. Neuropsicologia hoje: há retinotopia, isto é, cada ponto da retina corresponde a um ponto do córtex.
-->

---

# Lesão em V1 apaga parte do campo, nos dois olhos

<div class="ds-grid">

<Cerebro vista="medial" :lesao="[17]" />

<Relacao
  lesao="Córtex visual primário, só no hemisfério direito"
  funcao="Receber o sinal do campo visual esquerdo"
  sintoma="Hemianopsia: perda da metade esquerda do campo, com um olho ou com o outro"
/>

</div>

<Fonte>Mapa: Atlas ZscorePro. <em>Neuropsicologia hoje</em>, p. 55–56; <em>Neuropsicologia clínica</em>, seção “Comprometimento dos lobos occipitais”</Fonte>

<!--
Situação: depois de um AVC posterior, a pessoa bate no batente da porta sempre do mesmo lado e começa a ler a linha do meio.
Fechar um olho não resolve, porque a perda é do campo, e não do olho.
Na negligência a pessoa também ignora um lado, mas o problema é de atenção. É assunto da aula 05.
-->

---

# Cada área contribui com um aspecto da cena

<div class="ds-grid" style="gap: var(--ds-space-5)">

<Cerebro vista="medial" :areas="[18, 19, 37]" />

<div class="ds-small">

| Região | Contribui para | Se for lesada |
|---|---|---|
| **V4**, giros lingual e fusiforme | cor | <span class="ds-lesao">acromatopsia</span>: não vê cores |
| **V5/MT**, face lateral | movimento | <span class="ds-lesao">acinetopsia</span>: não vê movimento |
| **Giro fusiforme** | rostos | <span class="ds-lesao">prosopagnosia</span>: não reconhece rostos |

</div>
</div>

<Fonte>Mapa: Atlas ZscorePro. <em>Neuropsicologia clínica</em>, seção “Córtex visual extraestriatal”; <em>Neuropsicologia hoje</em>, p. 56</Fonte>

<!--
No mapa medial, o azul mostra as áreas 18, 19 e 37, onde ficam V4 e o giro fusiforme. V5/MT fica na face lateral, na junção entre occipital, temporal e parietal, e não aparece nesta vista.
A especialização é relativa: a mesma área responde a mais de um aspecto e as áreas trocam sinais nos dois sentidos. Bouvier e Engel (2006) analisaram 92 casos de acromatopsia: a perda raramente é completa e nunca fica restrita à cor.
Daltonismo é outra coisa: a alteração, em geral congênita, está nos cones da retina.
-->

---
layout: caso
kicker: Caso famoso · L.M., 43 anos
title: A mulher que não via movimento
etapas:
  - { titulo: O que aconteceu, texto: "Uma trombose venosa lesou os dois lados do cérebro. Ela deixou de ver o movimento." }
  - { titulo: A vida diária, texto: "Os carros estão longe e, de repente, perto. O café parece congelado ao cair na xícara." }
  - { titulo: O que se manteve, texto: "Campo visual, acuidade, cores, formas e reconhecimento normais nos testes." }
  - { titulo: Para discutir, texto: "O que isso diz sobre como o cérebro processa o movimento?", discutir: true }
---

<Fonte>Zihl, von Cramon e Mai, <em>Brain</em>, 1983; Zihl e Heywood, <em>Frontiers in Integrative Neuroscience</em>, 2015</Fonte>

<!--
L.M. teve a lesão em outubro de 1978 e foi avaliada em 1980, aos 43 anos, em Munique. O neurologista descreveu algo parecido com agorafobia e não excluiu causa psicogênica. A avaliação psiquiátrica não encontrou sintomas.
A lesão era bilateral, na região de V5/MT e arredores. Ela ainda percebia algum movimento lento no centro do campo (até cerca de 6 a 10 graus por segundo). O movimento percebido pela audição e pelo tato estava preservado (Zihl et al., 1983).
Conclusão a construir com a turma: ver movimento é uma função separável, que depende de áreas além de V1.
-->

---
layout: figura
imagem: /aula-03-acinetopsia.svg
alt: Quatro momentos de uma xícara enchendo. O primeiro e o último, já transbordando, são vistos. Os dois do meio aparecem apagados, com a legenda não visto.
legenda: Representação didática. Os tempos são ilustrativos.
---

# L.M. contornou a perda com o que restou

Ela parava de servir com o líquido a cerca de 1 cm da borda, usando a percepção de **distância**, que estava preservada.

Fazia compras com o mercado vazio e, no ônibus, seguia as costas do último passageiro.

A visão de movimento **não voltou**. A vida diária melhorou.

<Fonte>Zihl e Heywood, 2015</Fonte>

<!--
O caso mostra a lógica da reabilitação: a função perdida não se recuperou, e a pessoa aprendeu a usar o que estava preservado, com meses de treino supervisionado.
Conversar também era difícil: os lábios em movimento a atrapalhavam. Ela avisava os amigos de que não olharia para o rosto deles.
L.M. morreu em 2003.
-->

---
layout: caso
kicker: Caso famoso · D.B.
title: Ele acertava o que dizia não ver
etapas:
  - { titulo: O que aconteceu, texto: "Uma cirurgia retirou parte do córtex visual direito. Ele ficou cego para o campo esquerdo." }
  - { titulo: A surpresa, texto: "Instado a adivinhar, apontava luzes no campo cego e distinguia orientações acima do acaso." }
  - { titulo: O que ele dizia, texto: "Que não via nada. Ficou surpreso com os próprios resultados." }
  - { titulo: Para discutir, texto: "Se V1 foi retirado, por onde o sinal passou?", discutir: true }
---

<Fonte>Weiskrantz e colaboradores, <em>Brain</em>, 1974; Weiskrantz, <em>The Psychologist</em> (British Psychological Society)</Fonte>

<!--
O começo: o oftalmologista notou que D.B. alcançava a mão estendida melhor do que se esperava para quem não a via.
As fontes divergem sobre a lesão operada: Weiskrantz fala em tumor não maligno, e outros textos, em malformação vascular.
Weiskrantz chamou o fenômeno de blindsight, em português visão cega.
-->

---

# Visão cega: responder sem ter consciência de ver

<div class="ds-grid" style="align-items: start">
<div>

<Termo palavra="Visão cega">

Capacidade de detectar, localizar ou discriminar estímulos no campo cego por lesão de V1, sem relatar que os vê.

</Termo>

**T.N.**, cego nos dois lados após lesão bilateral de V1, atravessou um corredor desviando dos obstáculos.

</div>
<div>

<Nota titulo="Por onde passa o sinal">

Há ligações que chegam às áreas visuais sem passar por V1. Uma delas vai do tálamo direto a V5/MT.

</Nota>

<Nota tipo="alerta" titulo="Ainda em debate">

Luz espalhada e restos de V1 podem explicar parte dos casos.

</Nota>

</div>
</div>

<Fonte>Ajina e Bridge, <em>The Neuroscientist</em>, 2016; Cowey, <em>Experimental Brain Research</em>, 2010; de Gelder e colaboradores, <em>Current Biology</em>, 2008</Fonte>

<!--
Em um estudo com 17 pacientes, os 12 com visão cega tinham a conexão entre o corpo geniculado lateral e V5/MT preservada. Nos 5 sem visão cega, ela estava alterada ou não era mensurável (Ajina e Bridge, 2016).
G.Y. é o outro paciente famoso: a área V5 dele se ativava com movimento no campo cego, sem ativação de V1. Ele dizia ter consciência do movimento (Barbur et al., 1993), o que complica a ideia de que a visão cega é sempre inconsciente.
Nem toda pessoa com hemianopsia tem visão cega.
Cowey (2010) alerta que os artefatos são comuns e muitas vezes ignorados.
-->

---
layout: pergunta
title: Uma pessoa fecha o olho direito e continua sem ver o que está à esquerda. Fecha o esquerdo, e nada muda. Onde procurar a lesão?
resposta: Depois do quiasma, no hemisfério direito, do trato óptico até V1. A perda segue o campo visual, e não o olho.
---

<!--
Se a turma travar, volte ao esquema da via visual e siga o azul-escuro.
-->

---
layout: secao
title: Duas vias visuais
curto: Duas vias
objetivo: Ao final desta parte, você consegue diferenciar as vias ventral e dorsal, e dizer o que mudou no modelo.
---

---

# Do occipital saem duas grandes vias

<img src="/aula-03-duas-vias.svg" alt="Vista lateral do cérebro com a frente à esquerda. Uma seta sobe do occipital ao parietal: via dorsal, onde está e como agir. Outra segue do occipital ao temporal: via ventral, o que é." style="display: block; margin: 0.5rem auto 0; height: 345px" />

<Fonte>Mapa: Atlas ZscorePro. <em>Neuropsicologia hoje</em>, p. 56; Goodale e Milner, <em>Trends in Neurosciences</em>, 1992</Fonte>

<!--
Exemplo: pegar o copo de café. A via ventral diz que é o seu copo; a dorsal leva a mão até ele com a abertura certa.
Em 1983, Mishkin, Ungerleider e Macko descreveram uma via para objetos e outra para o espaço ("o quê" e "onde").
Em 1992, Goodale e Milner mudaram a pergunta: o que separa as vias é o uso da informação, perceber ou agir. O "onde" virou "como".
Ventral quer dizer do lado de baixo; dorsal, do lado de cima.
-->

---
layout: caso
kicker: Caso famoso · D.F., 34 anos
title: Ver a cor, e não a forma
etapas:
  - { titulo: O que aconteceu, texto: "Em 1988, intoxicou-se com monóxido de carbono de um aquecedor durante o banho." }
  - { titulo: O que se perdeu, texto: "Não reconhecia objetos pela forma, nem o marido. Não distinguia um quadrado de um retângulo." }
  - { titulo: O que se manteve, texto: "Via cores e texturas. Ao pegar um bloco, abria os dedos na medida certa." }
  - { titulo: Para discutir, texto: "Como a mão acerta o tamanho que ela não consegue informar?", discutir: true }
---

<Fonte>Goodale e colaboradores, <em>Nature</em>, 1991; Whitwell, Milner e Goodale, <em>Frontiers in Neurology</em>, 2014</Fonte>

<!--
Quadro: agnosia visual da forma. A acuidade, o reconhecimento pelo tato e a inteligência estavam em grande parte preservados (Milner et al., 1991).
A lesão principal é bilateral, no córtex occipital lateral, que faz parte da via ventral. A ressonância funcional confirmou: essa região não respondia a desenhos de objetos, e as regiões dorsais respondiam ao pegar (James et al., 2003).
Deixe a pergunta aberta: o próximo slide mostra a tarefa.
-->

---

# A mão de D.F. acertava o que ela não sabia mostrar

<img src="/aula-03-fenda.svg" alt="Duas tarefas com a mesma fenda inclinada. Na primeira, a paciente gira o cartão para mostrar a inclinação e erra. Na segunda, coloca o cartão na fenda e a mão gira corretamente." style="display: block; margin: 0.5rem auto 0; height: 325px" />

<Fonte>Goodale e colaboradores, 1991; Whitwell, Milner e Goodale, 2014. Esquema próprio.</Fonte>

<!--
Faça na sala: uma pessoa mostra com a mão a inclinação de um caderno; outra encaixa uma folha na abertura de uma pasta.
As duas tarefas usam a mesma informação visual. Muda a finalidade: relatar ou agir.
-->

---

# Ataxia óptica: ver bem e errar a mão

<div class="ds-grid">

<Cerebro :lesao="[7]" />

<Relacao
  lesao="Parietal posterior, na região do sulco intraparietal"
  funcao="Guiar a mão pela visão"
  sintoma="Descreve a maçaneta, mas erra ao alcançá-la, sem fraqueza que explique"
/>

</div>

<Fonte>Mapa: Atlas ZscorePro. Perenin e Vighetto, <em>Brain</em>, 1988</Fonte>

<!--
Perenin e Vighetto (1988) filmaram 10 pacientes com lesão parietal de um lado só. Eles erravam o alcance e também a orientação da mão. O déficit não se explicava por erro de percepção do espaço.
O mapa simplifica: a lesão comum incluía o sulco intraparietal e, com mais frequência, o lóbulo parietal superior.
Os erros aparecem sobretudo quando o objeto está fora do centro do olhar. Isso importa para a crítica que vem adiante.
Costuma ser confundida com desatenção ou problema de vista.
-->

---

# Os dois quadros parecem opostos

<Comparacao
  :quadros="['D.F. (via ventral)', 'Ataxia óptica (via dorsal)']"
  :linhas="[
    { funcao: 'Dizer a forma e a inclinação', valores: ['- Prejudicado', '+ Preservado'] },
    { funcao: 'Ajustar a mão ao objeto', valores: ['+ Em grande parte preservado', '- Prejudicado'] },
    { funcao: 'Reconhecer pela visão', valores: ['- Prejudicado', '+ Preservado'] },
  ]"
/>

Quando cada lesão poupa o que a outra prejudica, temos uma **dupla dissociação**: um forte indício de processos separados.

<Fonte>Goodale e Milner, 1992; Perenin e Vighetto, 1988</Fonte>

<!--
Uma dissociação só poderia ser explicada por uma tarefa ser mais difícil que a outra. A dupla torna essa explicação mais fraca.
Rossetti, Pisella e Vighetto (2003) contestam este par: os dois tipos de paciente não foram testados nas mesmas condições (visão central em um, periférica no outro). Para eles, a ataxia óptica é um déficit do controle imediato do movimento, e não de toda ação guiada pela visão.
-->

---
layout: figura
imagem: /aula-03-ebbinghaus.svg
alt: Dois círculos centrais iguais. O da esquerda, rodeado por círculos grandes, parece menor; o da direita, rodeado por círculos pequenos, parece maior.
legenda: Ilusão de Ebbinghaus, ou círculos de Titchener.
---

# A ilusão engana o olho. E a mão?

**1995:** ao pegar um disco, os dedos se abriam conforme o tamanho real, quase sem efeito da ilusão. Parecia prova das duas vias em pessoas sem lesão.

**2016:** quatro laboratórios repetiram o teste com 144 pessoas. A mão **também** sofre o efeito da ilusão.

A versão “a mão nunca se engana” ficou famosa demais.

<Fonte>Aglioti, DeSouza e Goodale, <em>Current Biology</em>, 1995; Kopiske e colaboradores, <em>Cortex</em>, 2016</Fonte>

<!--
Aglioti et al. (1995) testaram 14 pessoas com discos finos sobre a figura.
Kopiske et al. (2016) mostraram ainda que o efeito na mão não se explica por desviar dos círculos em volta como se fossem obstáculos. A discussão continuou em comentários na mesma revista.
Bom momento para falar de replicação: um achado bonito também precisa ser repetido.
-->

---

# O modelo de duas vias mudou

<Grade :cols="2">
<Cartao titulo="O que se mantém" destaque>

- Perceber e agir exigem cálculos visuais diferentes
- A via ventral pesa mais em reconhecer
- A via dorsal pesa mais em guiar a ação

</Cartao>
<Cartao titulo="O que foi revisto">

- A especialização é **relativa**, e as vias trocam informação
- D.F. também tem lesão na via dorsal
- A ataxia óptica não atinge todas as ações
- A via dorsal se divide em mais de uma rota

</Cartao>
</Grade>

<Fonte>Schenk e McIntosh, <em>Cognitive Neuroscience</em>, 2010; Whitwell, Milner e Goodale, 2014; Rossetti, Pisella e Vighetto, <em>Experimental Brain Research</em>, 2003</Fonte>

<!--
Schenk e McIntosh (2010) propõem abandonar a ideia de vias independentes, embora aceitem o modelo como boa descrição geral.
Schenk sugeriu que D.F. acertava graças ao tato ao tocar o objeto. Whitwell e colaboradores testaram com retorno tátil que não informava a largura, e ela continuou acertando.
Os autores do modelo também reconhecem que o desempenho dela ao pegar é bom, com um déficit pequeno.
Como usar na clínica: "ventral" e "dorsal" organizam as hipóteses; não são caixas separadas.
-->

---

# A via dorsal se abre em três rotas

| Do parietal para… | Ajuda a… | No dia a dia |
|---|---|---|
| **Pré-frontal** | manter posições na memória e controlar o olhar | lembrar onde pôs o copo sem olhar |
| **Pré-motor** | alcançar e pegar | segurar a barra do ônibus em movimento |
| **Temporal medial** | navegar pelo ambiente | voltar para casa por outro caminho |

A via do “onde” e a do “como” cabem no mesmo sistema, e a navegação entra nele.

<Fonte>Kravitz e colaboradores, <em>Nature Reviews Neuroscience</em>, 2011</Fonte>

<!--
A terceira rota passa pelo cíngulo posterior e pelo córtex retroesplenial até o hipocampo. Ela prepara o slide de orientação espacial.
As três rotas sustentam processamento consciente e não consciente (Kravitz et al., 2011).
Em 2013, o mesmo grupo reviu a via ventral: uma rede com idas e voltas, ligada a pelo menos seis outros sistemas, e não uma linha de montagem.
A evidência anatômica vem em boa parte de macacos.
-->

---
layout: pergunta
title: Uma pessoa nomeia a xícara sem hesitar, mas a mão passa ao lado dela. Que via você investiga, e por que não basta dizer “lesão dorsal”?
resposta: A dorsal, no parietal posterior. A especialização é relativa, e é preciso excluir perda de campo, fraqueza e desatenção.
---

---
layout: secao
title: Quando a percepção falha
curto: Alterações
objetivo: Ao final desta parte, você consegue dizer em que etapa o reconhecimento falhou, a partir do que a pessoa ainda faz.
---

---

# Reconhecer tem etapas, e cada uma pode falhar

<img src="/aula-03-cadeia.svg" alt="Quatro etapas em sequência: sentir, montar a forma, dar significado e nomear. Abaixo de cada uma, o quadro que surge quando ela falha: perda de campo visual, agnosia aperceptiva, agnosia associativa e afasia óptica." style="width: 100%; max-height: 270px; margin-top: 1.4rem" />

<Fonte><em>Neuropsicologia clínica</em>, seção “Funções visuoperceptivas”. Esquema próprio.</Fonte>

<!--
Siga uma chave pela sequência: ver os contornos, juntar em uma forma, saber que abre portas, dizer "chave".
Na afasia óptica, a pessoa reconhece o objeto (imita o uso) e não consegue nomeá-lo pela visão. Pelo tato, nomeia.
A sequência é didática. As idas e voltas da parte 1 continuam valendo.
-->

---

# Agnosia: a visão chega, o reconhecimento falha

<Comparacao
  :quadros="['Aperceptiva', 'Associativa']"
  :linhas="[
    { funcao: 'Copiar o desenho', valores: ['- Prejudicado', '+ Preservado'] },
    { funcao: 'Parear formas iguais', valores: ['- Prejudicado', '+ Preservado'] },
    { funcao: 'Dizer o que é, pela visão', valores: ['- Prejudicado', '- Prejudicado'] },
    { funcao: 'Reconhecer pelo tato', valores: ['+ Preservado', '+ Preservado'] },
  ]"
/>

**Agnosia** é não reconhecer por um sentido que ainda capta o estímulo. A divisão em dois tipos é de Lissauer (1890).

<Fonte>Lissauer, 1890/1988; De Renzi, <em>Seminars in Neurology</em>, 2000; Kumar e Wroten, <em>StatPearls</em>, 2023</Fonte>

<!--
Agnosia: alteração do reconhecimento em um sentido, sem que perda sensorial, linguagem, memória ou falta de familiaridade a expliquem.
Lesões: Neuropsicologia clínica associa a aperceptiva a áreas parietais e temporo-occipitais do hemisfério direito, e a associativa às regiões temporo-occipitais dos dois lados. De Renzi (2000) liga a associativa sobretudo à lesão occipitotemporal esquerda. Diga à turma que as fontes divergem.
A divisão em dois tipos simplifica: na prática há casos intermediários, e muitas cópias "boas" são lentas, feitas traço a traço.
-->

---

# A cópia mostra em que etapa a pessoa parou

<img src="/aula-03-copias.svg" alt="Três quadros. O modelo é uma chave. Na agnosia aperceptiva, a cópia são riscos soltos. Na agnosia associativa, a cópia é boa, mas a pessoa não sabe dizer o que desenhou." style="display: block; margin: 0.5rem auto 0; height: 320px" />

<Fonte>Desenhos ilustrativos, feitos para a aula; não são de pacientes. Baseados em De Renzi (2000) e <em>Neuropsicologia clínica</em>.</Fonte>

<!--
Pergunte: o que você faria em seguida? Colocar a chave na mão da pessoa. Se ela disser "chave" na hora, o conhecimento e a palavra estão lá: a falha é da visão até o significado.
-->

---
layout: caso
kicker: Caso famoso · Dr. P., relatado por Oliver Sacks
title: O homem que confundiu a mulher com um chapéu
etapas:
  - { titulo: Quem era, texto: "Cantor e professor de música. O oftalmologista não achou problema nos olhos." }
  - { titulo: O que falhava, texto: "Descreveu uma luva como uma superfície contínua com cinco bolsas. Não disse o que era." }
  - { titulo: O que se manteve, texto: "Reconheceu a rosa pelo cheiro e pessoas pela voz. Vestia-se e comia cantando." }
  - { titulo: Para discutir, texto: "Em que etapa ele parava? A descrição da luva ajuda?", discutir: true }
---

<Fonte>Sacks, <em>London Review of Books</em>, 1983; depois capítulo de livro com o mesmo título, 1985</Fonte>

<!--
Ele via partes e perdia o todo. Reconhecia rostos por traços marcantes, como o cabelo e o bigode de Einstein.
Ao imaginar um caminho, também omitia o lado esquerdo.
Cuidado com o caso: é um relato literário, sem bateria publicada nem diagnóstico confirmado. Sacks supôs um tumor ou um processo degenerativo na região visual. Hoje um quadro visual progressivo faria pensar em atrofia cortical posterior, na maioria das vezes ligada à doença de Alzheimer (Crutch et al., 2012), mas isso é hipótese.
Dr. P. deu aulas de música até o fim da vida: o que estava preservado organizava o dia dele.
-->

---

# Prosopagnosia: ver o rosto e não saber de quem é

<div class="ds-grid">

<Cerebro vista="medial" :lesao="[37]" />

<Relacao
  lesao="Região temporo-occipital, sobretudo o giro fusiforme, à direita ou dos dois lados"
  funcao="Reconhecer a identidade pelo rosto"
  sintoma="Não reconhece a filha até ela falar. Usa voz, cabelo, roupa e jeito de andar"
/>

</div>

<Fonte>Mapa: Atlas ZscorePro. <em>Neuropsicologia clínica</em>, seção “Prosopagnosia”; Barton, <em>Canadian Journal of Neurological Sciences</em>, 2025</Fonte>

<!--
O nome foi criado por Bodamer, em 1947.
Damasio, Damasio e Van Hoesen (1982) associavam o quadro a lesões dos dois lados. Trabalhos posteriores aceitam lesão só à direita em parte dos casos (De Renzi, 2000; Barton, 2025).
Barton descreve uma forma aperceptiva, ligada à região occipitotemporal inferior, e uma amnéstica, ligada ao temporal anterior.
Não é esquecer nomes. A pessoa costuma saber quem é alguém quando ouve a voz.
O exemplo da filha é inventado.
-->

---

# Rostos são especiais? A discussão continua

<Grade :cols="3">
<Cartao titulo="A favor de uma área">

Em 1997, uma área do giro fusiforme respondeu mais a rostos que a objetos em **12 de 15** pessoas.

</Cartao>
<Cartao titulo="Contra a exclusividade">

Muitos pacientes também falham com outros objetos parecidos entre si, como carros.

</Cartao>
<Cartao titulo="Sem lesão" destaque>

Há a forma **do desenvolvimento**, desde a infância. As estimativas vão de menos de 1% a cerca de 5%, conforme o critério.

</Cartao>
</Grade>

**No Brasil:** uma mulher de 46 anos não reconhecia familiares nem a si mesma em fotos, desde sempre. Também confundia cães e gatos.

<Fonte>Kanwisher e colaboradores, 1997; Barton, 2025; DeGutis e colaboradores, <em>Cortex</em>, 2023; Schultz e Bertolucci, <em>Dementia &amp; Neuropsychologia</em>, 2011</Fonte>

<!--
DeGutis et al. (2023) aplicaram critérios de vários estudos a 3.116 pessoas: de 0,64% a 5,42% com escore z, e de 0,13% a 2,95% com percentil. O número de 2% a 2,5%, muito repetido, depende do critério.
Farah et al. (1995) defenderam a especificidade: um paciente ia pior com rostos do que com objetos de dificuldade comparável. Barton (2025) resume achados de que, quando se considera a experiência com a categoria, os problemas com outros objetos aparecem.
Muita gente se diz "péssima com rostos". Há um contínuo, e isso não é diagnóstico.
-->

---

# Síndrome de Bálint: um objeto de cada vez

<img src="/aula-03-balint.svg" alt="À esquerda, uma mesa com xícara, óculos, pão e luminária. À direita, a mesma cena como a pessoa a relata: só os óculos." style="display: block; margin: 0.2rem auto 0; height: 205px" />

<div class="ds-grid ds-small" style="--ds-cols: 3; gap: var(--ds-space-5); align-items: start">
<div>

**Simultanagnosia:** não percebe mais de um objeto por vez

</div>
<div>

**Ataxia óptica:** erra ao alcançar o que vê

</div>
<div>

**Apraxia ocular:** não leva o olhar aonde quer

</div>
</div>

<Fonte>Bálint, 1909; Chechlacz e Humphreys, <em>Frontiers in Human Neuroscience</em>, 2014</Fonte>

<!--
Lesão típica: parietal ou parieto-occipital, dos dois lados. Causas: AVC bilateral, tumor, traumatismo, atrofia cortical posterior.
A pessoa pode parecer cega, porque esbarra nas coisas e não acha o que procura.
A cena é ilustrativa. O objeto percebido pode mudar de um momento para o outro.
Os três sinais podem aparecer separados, e as lesões variam. Por isso se discute se é uma síndrome única (Rizzo e Vecera, 2002; Chechlacz e Humphreys, 2014).
Simultanagnosia não é negligência, que ignora um lado do espaço (aula 05).
-->

---
layout: figura
imagem: /aula-03-referencias-espaciais.svg
alt: Dois quadros. No egocêntrico, uma pessoa aponta a padaria à sua esquerda. No alocêntrico, a padaria fica ao norte da praça, como em um mapa.
legenda: Duas formas de dizer onde fica a padaria.
---

# Perder-se tem mais de uma causa

- **Parietal posterior:** não localiza as coisas em relação a si
- **Cíngulo posterior:** reconhece a igreja, mas não sabe para que lado seguir
- **Giro lingual:** não reconhece a igreja da esquina
- **Para-hipocampal:** não aprende o caminho novo

<Fonte>Aguirre e D’Esposito, <em>Brain</em>, 1999; Kravitz e colaboradores, 2011</Fonte>

<!--
Egocêntrico: a referência é o próprio corpo. Alocêntrico: a referência é o ambiente.
A classificação é de Aguirre e D'Esposito (1999), na forma que já usamos em Processos Cognitivos e Neuro II: desorientação egocêntrica, de direção, agnosia de pontos de referência e desorientação anterógrada.
Exemplo: um senhor se mudou há quatro meses. Vai sozinho à casa antiga e se perde no condomínio novo. Qual das quatro? A anterógrada.
Neuropsicologia clínica associa a desorientação topográfica sobretudo ao parietal direito.
-->

---

# Construir exige ver, planejar e executar

**Visuoconstrução** é juntar partes em um todo: copiar um desenho, montar um móvel, arrumar a mala.

<img src="/aula-03-cubo.svg" alt="Três quadros: um cubo como modelo; uma cópia simplificada, associada à lesão parietal esquerda; e uma cópia com partes soltas e espaço desorganizado, associada à lesão parietal direita." style="display: block; margin: 0.6rem auto 0; height: 275px" />

<Fonte>Desenhos ilustrativos. <em>Neuropsicologia clínica</em>, seção “Visuoconstrução”; Gainotti e Trojano, <em>Handbook of Clinical Neurology</em>, 2018</Fonte>

<!--
O nome clássico da falha é apraxia construtiva.
A diferença entre os hemisférios é uma tendência descrita no livro, e não uma regra para localizar lesão pelo desenho.
Gainotti e Trojano (2018): as tarefas construtivas têm pouca relação entre si e envolvem visão, espaço, atenção, planejamento e movimento. Uma cópia ruim, sozinha, não diz qual deles falhou.
Na próxima aula, esse é o ponto de partida para o teste.
-->

---

# Os outros sentidos seguem a mesma lógica

| | Audição | Tato |
|---|---|---|
| **Córtex primário** | Temporal, áreas 41 e 42 | Giro pós-central, áreas 1, 2 e 3 |
| **Situação** | Ouve a campainha e não sabe que som é aquele | Procura a chave no bolso, sente algo e não sabe o que é |
| **Quadro** | <span class="ds-lesao">Agnosia auditiva</span> | <span class="ds-lesao">Agnosia tátil</span>, ou astereognosia |
| **O que se mantém** | A audição | A sensibilidade básica, na forma pura |

A pergunta é a mesma: **o sinal chega? A forma se organiza? Há reconhecimento?**

<Fonte><em>Neuropsicologia hoje</em>, p. 55; Slevc e Shell, <em>Handbook of Clinical Neurology</em>, 2015; Reed, Caselli e Farah, <em>Brain</em>, 1996</Fonte>

<!--
A agnosia auditiva pode ser geral ou mais restrita: surdez para palavras, para sons do ambiente ou para música (amusia). Também há formas aperceptivas e associativas (Slevc e Shell, 2015).
Tátil: Reed, Caselli e Farah (1996) estudaram uma pessoa com lesão parietal inferior esquerda que falhava em reconhecer pela mão, com a sensação preservada.
Correção útil: Dumard (p. 33) associa a agnosia auditiva ao lobo parietal. O córtex auditivo fica no lobo temporal, e as revisões ligam o quadro a lesões temporais.
Astereognosia às vezes é usada também quando a sensibilidade está alterada, como em Neuropsicologia hoje (p. 55).
Os sentidos se combinam: no efeito McGurk (1976), ver os lábios muda a sílaba que se ouve.
-->

---
layout: pergunta
title: Um homem copia bem o desenho de uma tesoura, mas não sabe o que desenhou. Com ela na mão, diz “tesoura”. O que ele tem, e como você sabe?
resposta: Agnosia associativa. A cópia mostra que a forma é percebida. O tato mostra que o conhecimento e a palavra estão preservados.
---

<!--
Pergunte também o que mudaria se ele imitasse o corte com os dedos ao ver a tesoura, sem conseguir dizer o nome. Nesse caso, a hipótese seria afasia óptica.
-->

---
layout: fecho
title: O que fica
pontos:
  - "Perceber é interpretar: o cérebro junta o sinal com o que já espera"
  - "As vias ventral e dorsal têm pesos diferentes, e trabalham juntas"
  - "O que a pessoa ainda faz (copiar, pegar, reconhecer pelo tato) mostra em que etapa a percepção falhou"
proximo: "Percepção: avaliação, teste associado e estudo de caso"
---
