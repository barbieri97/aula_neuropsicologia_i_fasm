<!--
  secao — abre uma parte da aula e diz o que o aluno vai conseguir fazer ao final dela.

  ---
  layout: secao
  title: Localização das funções
  curto: Localização      # opcional: o nome na trilha, se o título for longo
  objetivo: Ao final desta parte, você consegue explicar por que uma lesão não prova onde a função mora.
  ---

  "Parte 2 de 4" e a trilha do rodapé são calculadas a partir dos slides `secao` do deck.
  `title` e `objetivo` aceitam HTML.
-->
<script setup lang="ts">
import { usePartes } from '../lib/partes'

// `title` é campo reservado do Slidev e não chega como prop: lê-se pelo objeto `frontmatter`.
// Ver docs/design-system.md → "Os campos que o Slidev não entrega ao layout".
const props = defineProps<{
  objetivo?: string
  frontmatter?: Record<string, any>
}>()

const title = props.frontmatter?.title
const { secoes, atual } = usePartes()
</script>

<template>
  <div class="slidev-layout ds-escuro ds-secao">
    <p class="ds-rotulo">Parte {{ atual }} de {{ secoes.length }}</p>
    <h1 v-if="title" v-html="title" />
    <p v-if="objetivo" class="objetivo" v-html="objetivo" />
    <slot />
  </div>
</template>

<style scoped>
.ds-secao {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.ds-secao :deep(h1) {
  margin: 0;
  font-size: var(--ds-text-3xl);
}

.objetivo {
  max-width: 40ch;
  margin-top: var(--ds-space-5);
  font-size: var(--ds-text-lg);
}
</style>
