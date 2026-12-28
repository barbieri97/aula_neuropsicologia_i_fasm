---
theme: none
title: História e epistemologia da Neuropsicologia
info: Como a neuropsicologia aprendeu a ligar cérebro e comportamento, dos mapas de Gall às redes, e a lógica mínima para ler um escore.
colorSchema: light
download: true
layout: capa
kicker: Neuropsicologia I · FASM
subtitle: De onde vêm as ideias que usamos para ligar cérebro e comportamento
meta: Aula 02 · Prof. André Peres Barbieri
areas: [44, 45, 22]
---

<!--
As áreas acesas na capa são as que ficaram ligadas aos nomes de Broca (44 e 45) e Wernicke (22).

As referências completas desta aula estão em referencias/aula-02/artigos.md. Da ementa, os textos principais são: Dumard (2016), p. 12-22; Neuropsicologia: aplicações clínicas (2016), caps. 1, 2 e 13; Neuropsicologia hoje (2004), capítulos sobre Luria e sobre afasia.
-->

---
layout: roteiro
title: Roteiro
itens:
  - { tema: O que a neuropsicologia estuda, desc: "a pergunta da área e o que ela faz na prática" }
  - { tema: "Um lugar para cada função?", desc: "Gall, Phineas Gage, Broca, Wernicke e os críticos" }
  - { tema: Sistemas e conexões, desc: "Luria, as desconexões e as redes" }
  - { tema: O que uma lesão prova, desc: "dissociações, limites e métodos" }
  - { tema: Do Brasil ao escore, desc: "a área no país e a leitura de um resultado" }
---

<!--
Fio da aula: a cada parte, a mesma pergunta volta em outra forma. Se uma pessoa perde uma capacidade depois de uma lesão, o que isso nos diz sobre o cérebro?
-->

---
layout: secao
title: O que a neuropsicologia estuda
curto: O campo
objetivo: Ao final desta parte, você consegue dizer que pergunta a neuropsicologia faz e com que recursos ela responde.
---

---

# O mesmo arroz queimado, três explicações

<Grade :cols="3">
<Cartao rotulo="Atenção" titulo="Olhou para o lado">

O telefone tocou e a panela saiu do foco.

</Cartao>
<Cartao rotulo="Memória" titulo="Não registrou">

Minutos depois, a pessoa não sabe que ligou o fogo.

</Cartao>
<Cartao rotulo="Execução" titulo="Não conferiu">

Sabia da panela, sentiu o cheiro e não mudou o plano.

</Cartao>
</Grade>

O comportamento é igual. Como descobrir qual das três foi?

<!--
Peça à turma outras explicações: perda de olfato, sono, preocupação, remédio, um dia ruim. Todas são possíveis.

A cena é inventada. Ela serve para mostrar que um comportamento observado não revela sozinho a função que falhou. Quase tudo o que veremos hoje é a história de como a área lidou com esse problema.
-->

---

# A pergunta da área liga cérebro e comportamento

<Termo palavra="Neuropsicologia">

O estudo das relações entre o cérebro e o comportamento, incluindo a cognição e as emoções.

</Termo>

<Grade :cols="3">
<Cartao titulo="Avaliar">

Descrever o que está preservado e o que está prejudicado.

</Cartao>
<Cartao titulo="Reabilitar">

Planejar a intervenção a partir desse perfil.

</Cartao>
<Cartao titulo="Pesquisar">

Entender como a mente e o cérebro se organizam.

</Cartao>
</Grade>

<Fonte>Dumard (2016), p. 12-13 e 21-22; Hazin et al. (2018)</Fonte>

<!--
O termo é atribuído a William Osler, em 1913, e aparece no subtítulo do livro de Donald Hebb de 1949 (Dumard, 2016, p. 12-13).

Hazin e colaboradoras (2018) descrevem três faces da área: uma disciplina clínica, que identifica o perfil da pessoa; uma disciplina neurocientífica, que relaciona anatomia e clínica; e uma disciplina cognitiva, que testa teorias sobre a mente.

Exemplos para a sala: a escola que quer adequar o ensino; a equipe que planeja a reabilitação depois de um AVC; o juiz que precisa saber se uma pessoa consegue cuidar dos próprios bens.
-->

---

# O exame se apoia em quatro pilares

<Grade :cols="2">
<Cartao rotulo="1" titulo="Entrevista">

A história, a queixa e o que mudou na rotina.

</Cartao>
<Cartao rotulo="2" titulo="Observação">

Como a pessoa age na sala, em casa ou na escola.

</Cartao>
<Cartao rotulo="3" titulo="Testes">

Tarefas padronizadas, comparáveis com um grupo.

</Cartao>
<Cartao rotulo="4" titulo="Escalas">

O relato organizado da pessoa ou de quem convive com ela.

</Cartao>
</Grade>

<Fonte>Malloy-Diniz, Mattos, Abreu e Fuentes (2016), cap. 1</Fonte>

<!--
No caso do arroz: a entrevista pergunta desde quando acontece; a observação mostra se a pessoa se distrai na sala; os testes comparam atenção e memória com as de pessoas parecidas; a escala traz a visão da família.

O capítulo 1 de Neuropsicologia: aplicações clínicas insiste que o teste é um meio. O resultado só ganha sentido junto com os outros três pilares.
-->

---
layout: pergunta
title: Dona Lúcia queimou o arroz três vezes no mês. A filha pede "um teste de memória". O que falta perguntar antes?
instrucao: Dois minutos em dupla. Escrevam duas perguntas e digam qual função cada uma ajuda a investigar.
resposta: O que acontece no momento em que ela esquece, desde quando e em que outras situações. A resposta pode apontar para atenção, memória, planejamento ou algo fora da cognição.
---

<!--
Dona Lúcia é personagem inventada.

Exemplos de boas perguntas: "Ela lembra que tinha ligado o fogo?" (memória). "O que ela estava fazendo na hora?" (atenção). "Ela sentiu o cheiro?" (percepção). "Mudou algum remédio ou o sono?" (condições gerais).
-->

---
layout: secao
title: Um lugar para cada função?
curto: O lugar
objetivo: Ao final desta parte, você consegue comparar a visão localizacionista e a holista e contar o caso de Phineas Gage sem os exageros.
---

---
layout: figura
imagem: /aula-02-frenologia.png
alt: Quatro desenhos de cabeças divididas em áreas numeradas, cada número ligado a uma faculdade mental
legenda: Mapa frenológico em um dicionário de 1895. Domínio público, Wikimedia Commons.
lado: direita
---

# Gall buscou o caráter nas saliências do crânio

A **frenologia** partia de três ideias:

- a mente se divide em faculdades;
- cada faculdade tem um órgão no cérebro;
- o órgão desenvolvido faz saliência no crânio.

Franz Joseph Gall listou 27 faculdades. Seu discípulo Spurzheim acrescentou outras.

<Fonte>Dumard (2016), p. 17; Parker Jones et al. (2018)</Fonte>

<!--
Pergunte à turma: qual dessas três ideias ainda faz sentido? A segunda, em parte. A terceira caiu.

Paralelo cotidiano: testes de internet que leem a personalidade pelo formato do rosto ou da mão. A lógica é a mesma, de um sinal externo para um traço interno, sem conferir se a relação existe.

O mapa da figura é posterior a Gall e já traz 35 faculdades numeradas.
-->

---

# A frenologia foi testada e não se sustentou

<Grade :cols="2">
<Cartao rotulo="O teste" titulo="5.724 pessoas">

Pesquisadores mediram a forma da cabeça por ressonância e a compararam com 23 das faculdades de Gall.

</Cartao>
<Cartao rotulo="O resultado" titulo="Nenhuma relação">

As saliências do crânio não previram nenhuma das características avaliadas.

</Cartao>
</Grade>

<Nota titulo="O que ficou">

A suspeita de que partes diferentes do cérebro fazem trabalhos diferentes. Essa ideia abriu caminho para os estudos seguintes.

</Nota>

<Fonte>Parker Jones, Alfaro-Almagro e Jbabdi (2018)</Fonte>

<!--
Os participantes vieram do UK Biobank, um grande banco de dados britânico. Os autores usaram medidas atuais próximas de cada faculdade, como dados de estilo de vida e tarefas cognitivas.

Os autores comentam que um busto frenológico fiel aos dados deveria vir em branco. Eles também reconhecem que a noção de especialização funcional era boa.

Lição de método: uma teoria pode errar no como e acertar em uma parte da pergunta.
-->

---
layout: figura
imagem: /aula-02-gage.jpg
alt: Retrato antigo de Phineas Gage, com o olho esquerdo fechado, segurando a barra de ferro
legenda: Phineas Gage com a barra. Daguerreótipo, domínio público, Wikimedia Commons.
lado: direita
---

# Phineas Gage sobreviveu a uma barra de ferro

**1848, Estados Unidos.** Gage, 25 anos, chefiava uma obra de ferrovia. Uma explosão lançou a barra que ele usava para socar a pólvora.

O ferro entrou abaixo da maçã do rosto esquerda e saiu pelo alto da cabeça.

Ele falou poucos minutos depois.

<Fonte>Harlow (1848); Macmillan (2008)</Fonte>

<!--
O acidente foi em 13 de setembro de 1848, em Cavendish, no estado de Vermont. Harlow, o médico que o atendeu, publicou o relato no mesmo ano. A barra tinha cerca de 1,1 metro, 3 centímetros de diâmetro e 6 quilos (3 pés e 7 polegadas, 1 polegada e um quarto, 13 libras e um quarto).

Segundo o relato, Gage foi levado sentado em um carro de boi e subiu a escada do hotel com pouca ajuda. No mesmo dia disse que voltaria ao trabalho em um ou dois dias. Depois teve infecção e delírio, e a recuperação demorou.

Naquele momento o caso chamou atenção pela sobrevivência. A mudança de comportamento só ganhou destaque no segundo relato de Harlow, de 1868.
-->

---
layout: figura
imagem: /aula-02-gage-trajetoria.png
alt: Reconstrução do crânio de Gage em computador com a trajetória provável da barra em vermelho
legenda: Trajetória provável da barra. Recorte de Van Horn et al. (2012), CC BY.
lado: direita
---

# A lesão foi reconstruída a partir do crânio

Não houve autópsia do cérebro.

- **1994:** lesão pré-frontal nos **dois lados**.
- **2012:** lesão frontal **só à esquerda**.

O modelo de 2012 estima perda de 4% do córtex e de 11% da **substância branca**.

<Fonte>Damasio et al. (1994); Van Horn et al. (2012)</Fonte>

<!--
Em 1994, a estimativa foi da equipe de Damasio. Em 2012, de Van Horn e colegas.

Substância branca é o conjunto das fibras que ligam regiões do cérebro. Guarde essa informação: ela volta na parte 3.

Os números de Van Horn são estimativas de um modelo, feito com o crânio de Gage e cérebros de homens atuais. O próprio Harlow, em 1848, descreveu a passagem pelo lobo esquerdo. A reconstrução de Ratiu e colegas (2004) também apontou o lado esquerdo.

Mostre aos alunos que duas equipes sérias, com o mesmo crânio, chegaram a respostas diferentes.
-->

---
layout: figura
imagem: /aula-02-diligencia.jpg
alt: Diligência antiga de madeira, com rodas altas e assento elevado para o condutor
legenda: "Diligência do tipo Concord. Foto: Captain-tucker, CC BY-SA 3.0, Wikimedia Commons."
lado: direita
---

# Gage voltou a trabalhar

- Exibiu-se por pouco tempo com a barra.
- Ficou um ano e meio em uma cocheira.
- Conduziu diligências no **Chile** por vários anos.
- Voltou doente à família e morreu em **1860**, após crises convulsivas.

<Fonte>Macmillan (2008); Macmillan e Lena (2010)</Fonte>

<!--
Conduzir uma diligência com seis cavalos exigia acordar cedo, preparar os animais, cobrar passagens, lidar com passageiros e dirigir por horas em estrada ruim, em outro idioma. Peça à turma que liste as funções cognitivas envolvidas.

Macmillan e Lena propõem que a rotina estruturada desse trabalho ajudou na recuperação social. É uma hipótese plausível, apoiada em poucos documentos.

Datas em disputa: Harlow escreveu que ele foi ao Chile em 1852; um documento encontrado depois sugere 1854. Harlow também registrou a morte em 1861, mas os registros funerários indicam 1860. Alguns textos repetem o erro.
-->

---

# O que se sabe de Gage e o que foi acrescentado

<div class="ds-grid" style="gap: var(--ds-space-5); align-items: stretch">

<Nota titulo="Está nas fontes da época">

- Sobreviveu e voltou a andar, falar e trabalhar.
- O médico relatou que ficou impulsivo e irreverente.
- Os conhecidos diziam que ele "não era mais Gage".

</Nota>

<Nota titulo="Foi exagerado depois" tipo="alerta">

- Virou bêbado, violento e vagabundo.
- Nunca mais conseguiu trabalhar.
- Passou o resto da vida em circos.

</Nota>

</div>

Quase tudo o que se sabe da mudança cabe em menos de 200 palavras de Harlow.

<Fonte>Macmillan (2008); Macmillan e Lena (2010)</Fonte>

<!--
Macmillan lista apenas quatro fontes primárias: Harlow (1848), Bigelow (1850), Harlow (1868) e Jackson (1870). O que não vem delas, ou de documento semelhante, não é fato sobre Gage.

A mudança de comportamento foi relatada e merece crédito. O que as fontes não sustentam é uma mudança total e permanente.

Analogia: a história que passa de grupo em grupo no WhatsApp ganha um detalhe a cada envio. Cada autor acrescentou a Gage o que a sua teoria precisava.

Atividade rápida: peça que os alunos procurem um vídeo ou post sobre Gage e marquem o que não aparece nas fontes.
-->

---
layout: figura
imagem: /aula-02-encefalo-leborgne.jpg
alt: Cérebro de Leborgne conservado em um frasco, com lesão visível na região frontal esquerda
legenda: "Cérebro de Leborgne. Foto: Selbymay, CC BY-SA 4.0, Wikimedia Commons."
lado: direita
---

# Leborgne quase só dizia "tan"

Perdeu a fala por volta dos 30 anos e viveu 21 anos no hospital de Bicêtre, em Paris.

Paul Broca o examinou em **1861**, pouco antes da morte. A autópsia mostrou uma lesão no lobo frontal esquerdo.

Uma ressonância feita mais de um século depois mostrou que a lesão era **bem mais profunda**.

<Fonte>Thiebaut de Schotten et al. (2015); Dronkers et al. (2007)</Fonte>

<!--
O apelido "Tan" veio da sílaba que ele repetia. Prefira o nome dele.

O contexto ajuda a contar o caso. Em Paris, discutia-se se a fala ficava nos lobos frontais. Auburtin relatou que, ao pressionar de leve o lobo frontal exposto de um homem ferido, a fala dele parava no meio da palavra e voltava quando a pressão cessava. Broca viu em Leborgne a chance de testar a ideia (Thiebaut de Schotten et al., 2015).

Dronkers e colegas examinaram com ressonância os cérebros de Leborgne e de Lelong, o segundo paciente de Broca. As lesões avançam para regiões internas, e a parte que Broca destacou não coincide inteiramente com o que hoje se chama "área de Broca".

As afasias terão aula própria. Aqui o caso entra como marco histórico: um sintoma específico ligado a uma lesão localizada.
-->

---

# Duas lesões, duas dificuldades de linguagem

<div class="ds-grid" style="gap: var(--ds-space-5); align-items: center">

<Cerebro :areas="[44, 45, 22]" descricao="Vista lateral do hemisfério esquerdo com as áreas 44, 45 e 22 destacadas" />

<div>

<Pessoa nome="Paul Broca" papel="1861 · áreas 44 e 45" foto="/aula-02-broca.jpg">

Lesão frontal, com a **produção da fala** muito reduzida.

</Pessoa>

<Pessoa nome="Carl Wernicke" papel="1874 · parte posterior da área 22" foto="/aula-02-wernicke.jpg">

Lesão temporal, com a **compreensão da fala** prejudicada.

</Pessoa>

</div>

</div>

<Fonte>Dumard (2016), p. 18; Roelofs (2024). Mapa: Atlas ZscorePro. Retratos: domínio público</Fonte>

<!--
Os números são das áreas de Brodmann, um mapa do córtex feito depois de Broca e Wernicke. A correspondência é aproximada.

Pergunte: por que duas pessoas com dificuldades opostas são mais informativas do que uma? A resposta vem na parte 4, com a dupla dissociação.
-->

---

# Lichtheim desenhou a linguagem como um circuito

<img src="/aula-02-casa-lichtheim.svg" alt="Esquema em triângulo: o centro A recebe os sons ouvidos, o centro M comanda a fala e o centro B reúne os conceitos, com ligações entre os três" style="width: 100%" />

<Fonte>Esquema próprio, a partir de Lichtheim (1885), descrito em Roelofs (2024) e Hazin et al. (2018)</Fonte>

<!--
O esquema ficou conhecido como "casa de Lichtheim", pela forma do desenho original. A letra B vem do alemão Begriff, conceito.

Percorra o circuito com um exemplo. Alguém diz "café": o som chega a A, o significado é acionado em B, e a resposta sai por M. Para repetir uma palavra que você nunca ouviu, basta o caminho de A para M.

Os autores desse grupo foram chamados de fabricantes de diagramas. O nome tinha crítica: o desenho podia ficar mais arrumado do que o cérebro.

O texto original de Lichtheim não foi consultado; a descrição vem de Roelofs.
-->

---

# O circuito previu um sintoma antes de encontrá-lo

<img src="/aula-02-conducao.svg" alt="Centros A e M preservados, com a ligação entre eles interrompida: a pessoa entende, fala com fluência e repete mal" style="width: 100%" />

Wernicke deduziu do modelo a **afasia de condução**: se a ligação se rompe, a repetição falha.

<Fonte>Malloy-Diniz et al. (2016), cap. 1. Esquema próprio</Fonte>

<!--
Aqui está uma virada. O sintoma aparece com os dois centros funcionando, porque o problema está no caminho entre eles.

Analogia: dois celulares em perfeito estado e sem sinal. Nenhum dos aparelhos está quebrado, e a mensagem não chega.

Um modelo que faz previsões pode ser testado. Essa é uma vantagem do modelo de Wernicke sobre a frenologia.
-->

---

# Os holistas defenderam o cérebro como um todo

<div class="ds-grid" style="gap: var(--ds-space-5)">

<Pessoa nome="Pierre Flourens" papel="Fisiologista, 1794-1867" foto="/aula-02-flourens.jpg">

Opôs-se a Gall. Para ele, as funções dependiam do conjunto das regiões.

</Pessoa>

<Pessoa nome="Karl Lashley" papel="Psicólogo, 1890-1958">

Fez lesões em animais para achar o lugar da memória e não encontrou um ponto único.

</Pessoa>

</div>

<Grade :cols="2">
<Cartao titulo="Equipotencialidade">

Uma parte do córtex pode assumir o trabalho de outra.

</Cartao>
<Cartao titulo="Ação em massa">

O prejuízo depende de quanto tecido foi perdido.

</Cartao>
</Grade>

<Fonte>Malloy-Diniz et al. (2016), cap. 1; Dumard (2016), p. 17-18. Retrato: domínio público</Fonte>

<!--
Analogia para a ação em massa: um coral de cem vozes. Se dez pessoas saem, o som enfraquece, mas a música continua. Contraponto: se sai a única solista, um trecho some. Cada lado do debate tinha exemplos a favor.

Consequência prática, segundo o capítulo 1 de Aplicações clínicas: quem pensava de modo localizacionista usava o exame para achar o lugar da lesão; quem pensava de modo holista procurava um sinal geral de lesão, a chamada organicidade.

Atenção: Dumard (2016, p. 18) chama Lashley de localizacionista. As ideias dele, e o capítulo de Malloy-Diniz e colegas, o colocam entre os holistas.
Na p. 19, o mesmo livro situa a proposta de Luria e Vygotsky no fim do século XX e início do XXI. Vygotsky morreu em 1934 e Luria, em 1977: o trabalho deles é do século XX, bem antes disso.
-->

---
layout: pergunta
title: "Um vídeo diz: \"Phineas Gage perdeu o lobo frontal, virou psicopata e nunca mais trabalhou\". O que você corrige?"
instrucao: Um minuto sozinho, depois compare com o colega ao lado. Procurem três correções.
resposta: Parte do lobo frontal foi atingida, com reconstruções divergentes. As fontes relatam impulsividade, sem psicopatia. E ele trabalhou por anos, inclusive conduzindo diligências.
---

<!--
Aproveite para retomar localizacionismo e holismo. Pergunte como cada grupo leria o caso de Gage. O localizacionista procuraria a faculdade perdida. O holista lembraria que ele conservou quase tudo.
-->

---
layout: secao
title: Sistemas e conexões
curto: As conexões
objetivo: Ao final desta parte, você consegue explicar por que uma função pode falhar mesmo com as áreas principais intactas.
---

---

# Três respostas para a mesma pergunta

<img src="/aula-02-tres-modelos.svg" alt="Três esquemas: localizacionismo com lugares separados, holismo com o todo e sistemas com áreas ligadas" style="width: 100%" />

<Fonte>Esquema próprio, a partir de Malloy-Diniz et al. (2016), cap. 1</Fonte>

<!--
Compare com um restaurante. No primeiro modelo, cada prato sai de um único cozinheiro. No segundo, todos fazem tudo. No terceiro, há especialistas, e o prato só chega à mesa se eles trabalharem ligados.

O terceiro modelo guarda algo dos dois anteriores: há especialização, e o resultado depende do conjunto.
-->

---

# Para Luria, a função é um sistema

<Pessoa nome="Alexander Luria" papel="Neuropsicólogo soviético, 1902-1977" foto="/aula-02-luria.jpg">

Propôs a **localização dinâmica**: uma função complexa depende de várias regiões, e cada uma contribui com uma parte.

</Pessoa>

<Grade :cols="3">
<Cartao titulo="Ouvir">

"Anota o meu número" exige separar os sons.

</Cartao>
<Cartao titulo="Manter">

É preciso segurar os números por alguns segundos.

</Cartao>
<Cartao titulo="Escrever">

A mão organiza os traços na ordem certa.

</Cartao>
</Grade>

Anotar um telefone pode falhar em qualquer uma dessas etapas.

<Fonte>Neuropsicologia hoje (2004), p. 64-65. Retrato: domínio público</Fonte>

<!--
O exemplo do telefone foi criado para a aula. Continue a decomposição com a turma: ver o papel, lembrar a forma do algarismo, conferir se escreveu certo.

Consequência para a clínica: duas pessoas podem falhar na mesma tarefa por motivos diferentes. O trabalho do examinador é analisar como a pessoa erra, além de quanto ela acerta.

Volte ao arroz queimado da parte 1. É a mesma lógica.
-->

---

# Lavar a louça mobiliza as três unidades de Luria

<img src="/aula-02-luria.svg" alt="As três unidades funcionais: tono e vigília; receber, processar e guardar; programar, regular e verificar, com exemplos de lavar a louça" style="width: 100%" />

<Fonte>Esquema próprio, a partir de Neuropsicologia hoje (2004), p. 64-65, e Dumard (2016), p. 19-20</Fonte>

<!--
Leia de baixo para cima. Sem vigília, as outras duas não trabalham bem. Lembre como é estudar com muito sono: os olhos passam pela página e nada fica.

As unidades atuam juntas em toda atividade. A divisão ajuda a organizar o raciocínio, e o cérebro não tem três blocos independentes.

Pergunte: em qual unidade está o problema de quem para de lavar no meio e não percebe que restou louça na pia? A primeira hipótese é a terceira unidade, ligada à verificação.
-->

---

# Desconexão: os dois lados funcionam, a ponte caiu

<img src="/aula-02-ponte.svg" alt="Dois bairros funcionando, separados por uma ponte caída, sem que a entrega chegue" style="width: 100%" />

<Fonte>Esquema próprio, a partir de Catani e ffytche (2005)</Fonte>

<!--
A entrega não chega. Quem olha só para o bairro B pode concluir que ele parou de funcionar. O defeito está no caminho.

No cérebro, a ponte são os feixes de substância branca. Uma lesão ali pode produzir um sintoma parecido com o de uma lesão no córtex.

Retome a afasia de condução: ela foi pensada exatamente assim.
-->

---

# Geschwind trouxe as conexões de volta

<Pessoa nome="Norman Geschwind" papel="Neurologista norte-americano">

Em **1965**, reuniu casos em animais e em pessoas para explicar sintomas pela interrupção de conexões.

</Pessoa>

<LinhaDoTempo :itens="[
  { quando: 'Século XIX', o_que: 'Wernicke explica sintomas por ligações rompidas' },
  { quando: 'Depois', o_que: 'A ideia perde força com a crítica holista' },
  { quando: '1965', o_que: 'Geschwind a recupera' },
  { quando: 'Hoje', o_que: 'O foco passa às redes, com áreas e conexões estudadas juntas' }
]" />

<Fonte>Geschwind (1965); Catani e ffytche (2005)</Fonte>

<!--
Catani e ffytche contam essa história como subidas e quedas das síndromes de desconexão. Eles também ampliam a ideia: um sintoma pode vir de conexão perdida ou de conexão em excesso.

Não há foto de Geschwind com licença livre que pudéssemos usar.
-->

---

# Três casos famosos, relidos pelas conexões

<Grade :cols="3">
<Cartao rotulo="Comportamento" titulo="Phineas Gage">

A barra atingiu feixes que ligam o lobo frontal a outras regiões.

</Cartao>
<Cartao rotulo="Fala" titulo="Leborgne">

A lesão profunda interrompeu vias que passam sob o córtex.

</Cartao>
<Cartao rotulo="Memória" titulo="H.M.">

A cirurgia nos lobos temporais também cortou ligações do circuito da memória.

</Cartao>
</Grade>

<Nota titulo="Cuidado com a conclusão">

São reconstruções feitas com cérebros de outras pessoas. Elas indicam o que provavelmente se rompeu.

</Nota>

<Fonte>Thiebaut de Schotten et al. (2015)</Fonte>

<!--
H.M. é Henry Molaison (1926-2008). Ele passou por uma cirurgia para tratar epilepsia, feita por William Scoville, com retirada de partes internas dos dois lobos temporais. Depois dela, quase não formava lembranças novas. O caso será estudado na aula de memória.

Os autores sobrepuseram as lesões a um atlas das vias de 129 pessoas saudáveis. Eles mesmos apontam os limites: o cérebro de Gage não existe mais, o de Leborgne se deformou no frasco, e as descrições clínicas da época são incompletas.
-->

---
layout: pergunta
title: Uma pessoa entende o que ouve e fala com fluência, mas repete muito mal o que acabou de escutar. Onde está o problema?
instrucao: Respondam primeiro como um localizacionista estrito e depois pensando em conexões.
resposta: Pensando em conexões, os dois centros estão preservados e a ligação entre eles falhou. O localizacionista estrito teria de propor um centro só para a repetição.
---

<!--
É a afasia de condução do modelo de Wernicke. A explicação atual é mais complexa e fica para a aula de linguagem.
-->

---
layout: secao
title: O que uma lesão prova
curto: A inferência
objetivo: Ao final desta parte, você consegue dizer o que uma dissociação permite concluir e o que ela não permite.
---

---

# A sala escura não diz onde está o defeito

<img src="/aula-02-lampada.svg" alt="Interruptor quebrado, fio rompido e lâmpada queimada: nos três casos a sala fica escura" style="width: 100%" />

<Fonte>Esquema próprio, a partir da analogia em Neuropsicologia hoje (2004), p. 173</Fonte>

<!--
A analogia está no capítulo sobre afasia de Neuropsicologia hoje. Só no terceiro caso o defeito está na lâmpada.

Transponha: se a pessoa deixa de falar depois de uma lesão, a região lesada participa da fala. Isso é diferente de dizer que a fala mora ali.

Localizar o sintoma e localizar a função são tarefas diferentes.

Há mais um cuidado: uma lesão pode alterar por um tempo regiões distantes e intactas, fenômeno que Von Monakow chamou de diásquise em 1914.
-->

---

# Dois casos opostos valem mais que um

<img src="/aula-02-dissociacao.svg" alt="Barras ilustrativas: na dissociação simples uma pessoa fala mal e entende bem; na dupla, uma segunda pessoa mostra o padrão contrário" style="width: 100%" />

<Fonte>Dados ilustrativos. Conceito em Teuber (1955) e Malloy-Diniz et al. (2016), cap. 1</Fonte>

<!--
Barras em terracota: desempenho prejudicado. Barras em azul: preservado. Os valores são inventados.

Comece pela esquerda. A pessoa 1 fala mal e entende bem. Pode ser que as funções sejam separadas, mas pode ser que falar seja simplesmente mais difícil, e uma lesão qualquer derrube primeiro o mais difícil.

A pessoa 2 mostra o contrário. Agora a dificuldade não explica os dois casos. Isso é uma dupla dissociação, atribuída a Teuber.

Exemplo cotidiano: um aluno vai bem em redação e mal em matemática; o colega, o oposto. Fica difícil dizer que uma das matérias é só a versão mais difícil da outra.
-->

---

# A dupla dissociação é evidência, com limites

<div class="ds-grid" style="gap: var(--ds-space-5); align-items: stretch">

<Nota titulo="O que ela permite dizer">

- As duas tarefas dependem de processos ao menos em parte diferentes.
- A dificuldade geral não basta para explicar os casos.

</Nota>

<Nota titulo="O que ela não garante" tipo="alerta">

- Que existam dois módulos isolados.
- Que cada processo ocupe um único lugar.
- Que a tarefa meça só o que o nome dela diz.

</Nota>

</div>

<Fonte>Dunn e Kirsner (2003); Malloy-Diniz et al. (2016), cap. 1</Fonte>

<!--
Exemplo: um celular não faz ligações e navega na internet; outro liga e não navega. Os recursos se separam em parte. Mesmo assim, os dois usam a mesma bateria, a mesma tela e a mesma antena.

Há outros limites do estudo de lesões. As lesões não respeitam fronteiras entre áreas. As pessoas eram diferentes antes da lesão. E o cérebro se reorganiza depois dela. Leborgne viveu 21 anos com a dificuldade, e a lesão pode ter aumentado nesse período.
-->

---

# Alguns métodos medem, outros interferem

<Grade :cols="2">
<Cartao rotulo="Medir" titulo="O que acontece junto?">

Testes, EEG e ressonância funcional registram comportamento ou atividade.

</Cartao>
<Cartao rotulo="Interferir" titulo="O que muda se eu mexer?">

A estimulação magnética altera por pouco tempo a atividade de uma região.

</Cartao>
</Grade>

<Nota titulo="Onde entra a lesão">

A lesão também altera o cérebro, mas ninguém a planejou. O pesquisador chega depois e não escolhe lugar nem tamanho.

</Nota>

<Fonte>Neuropsicologia: aplicações clínicas (2016), cap. 2</Fonte>

<!--
Exemplo cotidiano. Medir: notar que a conta de luz sobe nos dias de calor. Interferir: desligar o ar-condicionado e ver se a conta cai. A segunda opção fala melhor de causa.

Na ressonância funcional, ver uma região mais ativa durante uma tarefa não prova que ela seja necessária para a tarefa. A lesão e a estimulação ajudam nessa pergunta. Por isso os métodos se completam.
-->

---

# Nenhum método vê tudo

<img src="/aula-02-metodos.svg" alt="Gráfico de posição: o EEG acompanha melhor o tempo, em milissegundos; a ressonância funcional localiza melhor no espaço, em milímetros" style="width: 100%" />

<Fonte>Esquema próprio, a partir de Eysenck e Keane (2017), cap. 1</Fonte>

<!--
Compare com um jogo de futebol. O rádio conta o lance na hora, sem mostrar a posição exata de cada jogador. A foto aérea mostra a posição de todos, sem a sequência da jogada.

O EEG registra a atividade elétrica no couro cabeludo. A ressonância funcional acompanha mudanças no sangue, que levam alguns segundos.

A posição das caixas é qualitativa. Quando métodos com limites diferentes apontam para a mesma conclusão, a confiança aumenta.
-->

---
layout: pergunta
title: Uma reportagem diz que cientistas "acharam o lugar da honestidade", porque uma região se ativou no exame. O que falta para aceitar?
instrucao: Em trios, usem duas ideias desta parte. Três minutos.
resposta: Falta saber se a região é necessária, se ela também se ativa em outras tarefas e se a tarefa media mesmo honestidade. Estudos de lesão ou estimulação ajudariam.
---

<!--
A reportagem é inventada. Compare com a frenologia: a tecnologia mudou, e o erro de dar um endereço único a um traço complexo pode voltar.
-->

---
layout: secao
title: Do Brasil ao escore
curto: Brasil e escore
objetivo: Ao final desta parte, você consegue situar a área no Brasil e explicar o que um escore z e um percentil informam.
---

---

# No Brasil, a área começou pela neurologia infantil

<LinhaDoTempo :itens="[
  { quando: '1950', o_que: 'Antonio Branco Lefèvre, pediatra, defende tese sobre afasia em crianças' },
  { quando: '1975', o_que: 'Cria na USP um setor dedicado às funções nervosas superiores' },
  { quando: '1988', o_que: 'É fundada a Sociedade Brasileira de Neuropsicologia' },
  { quando: '2004', o_que: 'O CFP reconhece a Neuropsicologia como especialidade em Psicologia' }
]" />

<Fonte>Hazin et al. (2018); Dumard (2016), p. 21-22</Fonte>

<!--
Lefèvre é considerado o patrono da neuropsicologia brasileira. Beatriz Lefèvre e Cândida Pires de Camargo também tiveram papel central na formação da área em São Paulo.

Hazin e colaboradoras contaram 82 grupos de pesquisa no CNPq: 46 no Sudeste, 3 no Norte e 1 no Centro-Oeste. Pergunte o que essa concentração provoca. Uma consequência é ter menos estudos e menos normas sobre as populações das outras regiões. Isso prepara o fim da aula.
-->

---

# A regra atual é a Resolução CFP nº 23/2022

<Grade :cols="3">
<Cartao titulo="O que reconhece">

Treze especialidades. A Neuropsicologia é uma delas.

</Cartao>
<Cartao titulo="O que descreve">

Avaliação, diagnóstico, intervenção, reabilitação e pesquisa.

</Cartao>
<Cartao titulo="O que pede">

Tempo de registro e prática, mais curso de especialização ou prova.

</Cartao>
</Grade>

<Nota titulo="Uma dúvida comum">

O título de especialista é um registro no Conselho. Segundo o CRP-03, ele não é obrigatório para atuar na área.

</Nota>

<Fonte>CFP, Resolução nº 23, de 13 de outubro de 2022; CRP-03, cartilha sobre especialidades (2025)</Fonte>

<!--
A Resolução 23/2022 revogou normas anteriores, entre elas a 13/2007. O tempo mínimo de inscrição é de dois anos, e cada profissional pode registrar até duas especialidades.

A resolução cita contextos clínicos, jurídicos e periciais, além de políticas públicas.

Não precisar do título não dispensa o preparo. O Código de Ética pede que o psicólogo assuma só o trabalho para o qual está capacitado (art. 1º, alínea b).

Antes da aula, vale conferir no site do CFP se houve mudança recente.
-->

---

# Esperar 16 minutos pelo ônibus é muito?

<img src="/aula-02-onibus.svg" alt="Duas linhas de ônibus com média de 10 minutos: na linha 1 as esperas ficam perto da média; na linha 2 variam muito" style="width: 100%" />

<Fonte>Dados ilustrativos</Fonte>

<!--
Na linha 1, 16 minutos é estranho: algo aconteceu. Na linha 2, é um dia comum. A média é a mesma. O que muda é a variação.

Média: o valor típico do grupo. Desvio-padrão: o quanto os valores costumam se afastar da média.

Agora troque ônibus por teste. "Fez 16 pontos" não informa nada sem a média e a variação de um grupo de comparação. Esse grupo é a norma.
-->

---

# O escore z diz a que distância da média você está

<Termo palavra="Escore z">

(resultado da pessoa − média do grupo) ÷ desvio-padrão do grupo

</Termo>

<Grade :cols="2">
<Cartao rotulo="Linha 1 · desvio 2" titulo="z = +3">

(16 − 10) ÷ 2 = 3. Espera muito fora do comum.

</Cartao>
<Cartao rotulo="Linha 2 · desvio 6" titulo="z = +1">

(16 − 10) ÷ 6 = 1. Espera quase comum.

</Cartao>
</Grade>

O **escore bruto** é o mesmo: 16. O **escore normativo** muda com o grupo.

<Fonte>Neuropsicologia: aplicações clínicas (2016), cap. 13. Dados ilustrativos</Fonte>

<!--
Faça a conta no quadro com a turma.

O sinal indica o lado: positivo acima da média, negativo abaixo. Se acima é bom ou ruim depende da medida. Em espera, tempo e erros, mais costuma ser pior. Em acertos, mais costuma ser melhor. Alguns manuais já invertem o sinal, e por isso é preciso ler como cada um apresenta o resultado.
-->

---

# O percentil conta quantos ficaram abaixo

<img src="/aula-02-curva.svg" alt="Curva normal com os valores de z e os percentis correspondentes, de 1 a 99" style="width: 100%" />

**Percentil 25** significa resultado igual ou superior ao de cerca de 25% do grupo.

<Fonte>Esquema próprio, com valores de Neuropsicologia: aplicações clínicas (2016), cap. 13</Fonte>

<!--
Erro comum: ler percentil 25 como "acertou 25%". Uma pessoa pode acertar 80% dos itens e ficar no percentil 25, se quase todos acertam mais.

Exemplo: em uma corrida com cem pessoas, chegar à frente de 25 delas não diz quantos minutos você levou.

Cerca de 68% das pessoas ficam entre −1 e +1, e 95% entre −2 e +2. Os pontos de corte variam entre autores e contextos: alguns usam −1,5, outros −2. O capítulo 13 discute isso.

A conversão entre z e percentil do desenho vale para distribuições próximas da curva normal. Um z baixo descreve um desempenho pouco comum no grupo e sozinho não fecha diagnóstico.
-->

---

# A escolaridade muda até uma tarefa simples

<img src="/aula-02-escolaridade.svg" alt="Média de animais ditos em um minuto: 12,1 sem alfabetização; 12,3 com 1 a 4 anos; 14,0 com 5 a 8; 16,7 com 9 a 11; 17,8 com mais de 11 anos de estudo" style="width: 100%" />

Animais ditos em um minuto por 257 brasileiros saudáveis, por anos de estudo.

<Fonte>Gráfico próprio, com dados de Brucki e Rocha (2004)</Fonte>

<!--
Faça a tarefa com a turma antes de mostrar o gráfico: um minuto, o máximo de animais. Avise que ninguém precisa dizer o resultado.

Todos os participantes eram saudáveis. A diferença vem da história de cada um, e a escolaridade teve o maior efeito no estudo. Não houve diferença entre homens e mulheres.

A escola treina muito do que um teste pede: responder rápido, seguir instrução, usar lápis e papel. Quem não teve escola pode ir pior sem ter lesão nenhuma (Aplicações clínicas, capítulo sobre baixa escolaridade).

A idade também pesa. Por isso as normas costumam ser separadas por idade e, quando possível, por escolaridade.
-->

---

# Dez animais é pouco? Depende do grupo

<img src="/aula-02-mesmo-bruto.svg" alt="O mesmo escore de 10 animais corresponde a z de −0,74 no grupo com 1 a 4 anos de estudo e a z de −1,60 no grupo com 9 a 11 anos" style="width: 100%" />

<Fonte>Cálculo próprio, com médias e desvios de Brucki e Rocha (2004)</Fonte>

<!--
As contas: (10 − 12,3) ÷ 3,1 = −0,74 e (10 − 16,7) ÷ 4,2 = −1,60.

O primeiro resultado fica um pouco abaixo do percentil 25. O segundo fica perto do percentil 5.

Se a pessoa com 3 anos de estudo for comparada com o grupo errado, um desempenho comum vira um falso prejuízo. O contrário também acontece: alguém com alta escolaridade pode ter um prejuízo real e parecer bem diante de uma norma pouco exigente.

O desenho supõe curvas normais e serve para ensinar. Para uso clínico, siga as normas do teste escolhido.
-->

---
layout: pergunta
title: "Em um teste, a média do grupo é 50 e o desvio-padrão é 10. Seu Antônio fez 35. Qual é o z, e o que falta saber?"
instrucao: Façam a conta e escrevam duas informações que mudariam a interpretação.
resposta: "z = (35 − 50) ÷ 10 = −1,5. Falta saber se o grupo tem idade e escolaridade parecidas com as dele, e o que mostram a entrevista, a observação e os outros resultados."
---

<!--
Seu Antônio é personagem inventado, e os números não vêm de nenhum teste.

Se sobrar tempo, pergunte em que percentil ele estaria: entre o 5 e o 10.
-->

---
layout: fecho
title: O que levar desta aula
pontos:
  - "A área foi do lugar único às redes, com especialização e conexão juntas."
  - "Uma lesão mostra o que deixou de funcionar. Onde a função está é outra pergunta."
  - "Gage mudou, mas também trabalhou por anos. Vale voltar às fontes."
  - "Um escore bruto só ganha sentido diante de um grupo parecido com a pessoa."
proximo: "Percepção: fundamentos teóricos e bases neurobiológicas"
---

<!--
Referências completas em referencias/aula-02/artigos.md.

Para quem quiser ler mais: Macmillan (2008), sobre o mito de Gage, tem leitura acessível e está aberto no site da British Psychological Society. Hazin e colaboradoras (2018) contam a história da área em português.

Pergunta de saída: qual das ideias de hoje você ouviu antes contada de outro jeito?
-->
