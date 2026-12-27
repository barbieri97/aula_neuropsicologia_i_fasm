---
theme: none
title: Neuropsicologia I
info: Um slide por layout e por componente, com a situação de uso nas notas
colorSchema: light
layout: capa
kicker: FASM
subtitle: Da lesão à função, da função à pessoa
meta: Catálogo do design system
---

<!--
Este é o catálogo: a versão renderizada do que docs/design-system.md descreve. Abra com
`npm run ref`. O `_` no nome mantém este deck fora do site. Todo layout ou componente novo
ganha um slide aqui.

Os textos e o caso clínico são amostras para mostrar as peças, não material de aula.
-->

---
layout: roteiro
title: Roteiro
itens:
  - Origens da neuropsicologia
  - { tema: Localização das funções, desc: "o item marcado com <code>atual</code>" }
  - Sistemas funcionais
  - Avaliação e prática clínica
atual: 2
---

<!-- roteiro: o índice da aula. A trilha do rodapé ainda não aparece porque nenhuma seção começou. -->

---
layout: secao
title: Origens da neuropsicologia
curto: Origens
objetivo: Ao final desta parte, você consegue situar os casos que deram início à área.
---

<!-- secao: abre uma parte e diz o objetivo. "Parte 1 de 4" e a trilha são calculadas sozinhas. -->

---

# Três marcos

<LinhaDoTempo :itens="[
  { quando: '1848', o_que: 'Phineas Gage', desc: 'Lesão frontal e mudança de comportamento' },
  { quando: '1861', o_que: 'Paul Broca', desc: 'Lesão frontal esquerda e perda da fala' },
  { quando: '1874', o_que: 'Carl Wernicke', desc: 'Lesão temporal e prejuízo da compreensão' },
]" />

<!-- LinhaDoTempo: história, ou etapas de um processo. -->

---

# Quem é citado

<div class="ds-grid">
<div>

<Pessoa nome="Paul Broca" papel="1824–1880">

Associou a perda da fala a lesões do lobo frontal esquerdo.

</Pessoa>

<Pessoa nome="Carl Wernicke" papel="1848–1905">

Descreveu um prejuízo da compreensão, com fala fluente.

</Pessoa>

</div>
<div>

<Citacao autor="Autor citado" fonte="Obra, ano">

O texto da citação entra aqui, com o crédito logo abaixo.

</Citacao>

</div>
</div>

<!-- Pessoa: sem `foto`, entra a inicial. Citacao: a palavra de outra pessoa, com crédito. -->

---
layout: secao
title: Localização das funções
curto: Localização
objetivo: Ao final desta parte, você consegue explicar por que uma lesão não prova onde a função mora.
---

---

# Lesão frontal esquerda e fala

<div class="ds-grid">

<Cerebro conjunto="frontal" :lesao="[44, 45]" />

<Relacao
  lesao="Giro frontal inferior esquerdo"
  funcao="Produção da fala"
  sintoma="Fala lenta, com esforço e poucas palavras"
/>

</div>

<Fonte>Mapa: Atlas ZscorePro</Fonte>

<!-- Cerebro + Relacao: a peça central. Terracota é lesão ou prejuízo; azul é função. -->

---

# Memória e lobo temporal medial

<div class="ds-grid">

<Cerebro vista="medial" :areas="[28, 34, 35, 36]" />

<div>

As áreas em azul-escuro formam o córtex **entorrinal**, **perirrinal** e **para-hipocampal**.

A vista medial mostra o que a lateral esconde.

</div>
</div>

<Fonte>Mapa: Atlas ZscorePro</Fonte>

<!-- Cerebro vista="medial": `areas` pinta em azul o que é função ou estrutura, sem lesão. -->

---

# Duas lesões, dois padrões

<Comparacao
  :quadros="['Afasia de Broca', 'Afasia de Wernicke']"
  :linhas="[
    { funcao: 'Fluência', valores: ['- Prejudicada', '+ Preservada'] },
    { funcao: 'Compreensão', valores: ['+ Mais preservada', '- Prejudicada'] },
    { funcao: 'Repetição', valores: ['- Prejudicada', '- Prejudicada'] },
  ]"
/>

Leia na diagonal: o que falha em um quadro se mantém no outro.

<!-- Comparacao: `-` é prejuízo, `+` é preservado. A palavra é obrigatória, a cor só reforça. -->

---
layout: caso
kicker: Caso fictício
title: Mulher, 62 anos, após um AVC
etapas:
  - { titulo: O que se observa, texto: "Fala em palavras isoladas. Cumpre ordens simples. Não repete frases." }
  - { titulo: O que isso sugere, texto: "Produção prejudicada, com compreensão mais preservada." }
  - { titulo: O que falta testar, texto: "Discuta em dupla antes de avançar.", discutir: true }
---

<!-- caso: uma etapa por clique. A turma levanta a hipótese antes de vê-la. -->

---
layout: pergunta
title: Que padrão de resultados separa a afasia de Broca da de Wernicke?
resposta: Fluência e compreensão falham em sentidos opostos. A repetição falha nas duas.
---

<!-- pergunta: prática de recuperação. A resposta aparece no clique. -->

---
layout: secao
title: Sistemas funcionais
curto: Sistemas
objetivo: Ao final desta parte, você consegue descrever uma função como trabalho de várias regiões.
---

---
layout: destaque
title: Se uma lesão apaga uma função, a função morava ali?
---

<!-- destaque: uma frase sozinha. -->

---

# Um conceito e um aparte

<Termo palavra="Afasia">

Alteração adquirida da linguagem, causada por lesão cerebral.

</Termo>

<div class="ds-grid" style="gap: var(--ds-space-5)">

<Nota titulo="Na avaliação">

Observe fluência, compreensão, repetição e nomeação.

</Nota>

<Nota tipo="alerta" titulo="Erro comum">

Confundir afasia com dificuldade de articular a fala.

</Nota>

</div>

<!-- Termo: a definição que a turma copia. Nota: o aparte; `alerta` é para o erro de interpretação. -->

---

# Conceitos do mesmo tipo

<Grade :cols="3">
<Cartao titulo="Codificação">

Transformar a experiência em um registro.

</Cartao>
<Cartao titulo="Armazenamento" destaque>

Manter o registro ao longo do tempo.

</Cartao>
<Cartao titulo="Evocação">

Recuperar o registro quando ele é preciso.

</Cartao>
</Grade>

<!-- Grade + Cartao: duas ou três colunas. `destaque` em no máximo um cartão. -->

---
layout: secao
title: Avaliação e prática clínica
curto: Avaliação
objetivo: Ao final desta parte, você consegue ligar a queixa a uma hipótese testável.
---

---
layout: figura
imagem: /catalogo-curva-normal.svg
alt: Curva normal com a faixa abaixo de menos dois desvios-padrão destacada
legenda: Curva normal, com a faixa abaixo de z = −2 em terracota.
---

# Figura e texto lado a lado

A imagem é o argumento; o texto comenta.

`lado: esquerda` inverte os dois.

<!-- figura: `imagem`, nunca `src`. Os arquivos ficam em aulas/public/. -->

---

# Markdown puro

Parágrafo com **negrito**, *itálico* e um [link](https://sli.dev/).

- Item de lista
- Outro item
  - Sublista, menor e mais discreta

| Etapa | Pergunta |
|---|---|
| Entrevista | O que mudou, e desde quando? |
| Testagem | Que funções explicam a queixa? |

<!-- Sem componente nenhum. É assim que o texto de todo dia se parece. -->

---
layout: fecho
title: O que fica
pontos:
  - Uma lesão mostra o que é necessário para a função, não onde ela mora
  - O que está preservado informa tanto quanto o que falhou
proximo: a próxima aula
---
