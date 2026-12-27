<!--
  caso — um caso clínico em etapas, uma por clique: a turma levanta a hipótese antes de vê-la.

  ---
  layout: caso
  kicker: Caso fictício
  title: Mulher, 62 anos, após um AVC
  etapas:
    - { titulo: O que se observa, texto: Fala em palavras isoladas. }
    - { titulo: O que isso sugere, texto: Produção prejudicada. }
    - { titulo: O que falta testar, texto: Discuta em dupla., discutir: true }
  ---

  A primeira etapa já aparece; as outras esperam o clique. `discutir: true` marca, com
  contorno tracejado, a etapa que fica aberta para a turma. De 2 a 4 etapas.
  `title`, `titulo` e `texto` aceitam HTML.
-->
<script setup lang="ts">
// `title` é campo reservado do Slidev e não chega como prop: lê-se pelo objeto `frontmatter`.
// Ver docs/design-system.md → "Os campos que o Slidev não entrega ao layout".
const props = defineProps<{
  kicker?: string
  etapas?: { titulo?: string, texto?: string, discutir?: boolean }[]
  frontmatter?: Record<string, any>
}>()

const title = props.frontmatter?.title
</script>

<template>
  <div class="slidev-layout ds-caso">
    <p v-if="kicker" class="ds-rotulo" v-html="kicker" />
    <h1 v-if="title" v-html="title" />

    <ol class="etapas" :style="{ '--n': etapas?.length ?? 1 }">
      <template v-for="(e, i) in etapas" :key="i">
        <li v-if="i === 0">
          <p class="titulo"><span>{{ i + 1 }}.</span> <span v-html="e.titulo" /></p>
          <p class="texto" v-html="e.texto" />
        </li>
        <li v-else v-click :class="{ discutir: e.discutir }">
          <p class="titulo"><span>{{ i + 1 }}.</span> <span v-html="e.titulo" /></p>
          <p class="texto" v-html="e.texto" />
        </li>
      </template>
    </ol>

    <slot />
  </div>
</template>

<style scoped>
.slidev-layout .etapas {
  display: grid;
  grid-template-columns: repeat(var(--n), minmax(0, 1fr));
  gap: var(--ds-space-5);
  margin: var(--ds-space-6) 0 0;
  padding: 0;
  list-style: none;
}

.slidev-layout .etapas li {
  margin: 0;
  padding: var(--ds-space-4);
  border: var(--ds-border) solid transparent;
  border-radius: var(--ds-radius);
  background: var(--ds-surface);
}

.slidev-layout .etapas li.discutir {
  border: var(--ds-border) dashed var(--ds-muted);
  background: transparent;
}

.etapas .titulo {
  margin: 0 0 var(--ds-space-2);
  color: var(--ds-accent);
  font-weight: 500;
}

.etapas .texto {
  margin: 0;
}
</style>
