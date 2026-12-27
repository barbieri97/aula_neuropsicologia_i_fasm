<!--
  capa — o primeiro slide da aula.

  ---
  layout: capa
  kicker: Neuropsicologia I · FASM
  subtitle: A pergunta que a aula responde
  meta: Aula 01
  areas: [44, 45]      # opcional: áreas do mapa ligadas ao tema da aula
  vista: lateral       # lateral (padrão) | medial
  ---

  `title` vem do headmatter: no primeiro slide o bloco é headmatter e frontmatter ao mesmo
  tempo, não repita o campo. `kicker`, `subtitle` e `meta` aceitam HTML.
-->
<script setup lang="ts">
// `title` é campo reservado do Slidev e não chega como prop: lê-se pelo objeto `frontmatter`.
// Ver docs/design-system.md → "Os campos que o Slidev não entrega ao layout".
const props = defineProps<{
  kicker?: string
  subtitle?: string
  meta?: string
  areas?: number[]
  vista?: 'lateral' | 'medial'
  frontmatter?: Record<string, any>
}>()

const title = props.frontmatter?.title
</script>

<template>
  <div class="slidev-layout ds-escuro ds-capa">
    <div class="texto">
      <p v-if="kicker" class="ds-rotulo" v-html="kicker" />
      <h1 v-if="title" v-html="title" />
      <p v-if="subtitle" class="ds-lead" v-html="subtitle" />
      <slot />
      <p v-if="meta" class="ds-small meta" v-html="meta" />
    </div>
    <Cerebro :vista="vista" :areas="areas" descricao="Mapa das áreas de Brodmann" />
  </div>
</template>

<style scoped>
.ds-capa {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: var(--ds-space-6);
  align-items: center;
  padding-bottom: 2.8rem;
}

.ds-capa :deep(h1) {
  margin: 0;
  font-size: var(--ds-text-3xl);
}

.ds-capa .ds-rotulo {
  margin-bottom: var(--ds-space-4);
}

.ds-capa .meta {
  margin-top: var(--ds-space-7);
}
</style>
