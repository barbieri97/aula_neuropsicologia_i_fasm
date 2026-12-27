<!--
  destaque — uma frase sozinha na tela: a tese da aula, a pergunta que abre a discussão.

  ---
  layout: destaque
  title: Se uma lesão apaga uma função, a função morava ali?
  fonte: Autor, <em>Obra</em>, ano
  ---

  `title` e `fonte` aceitam HTML. Para pergunta que a turma responde de memória, use `pergunta`.
-->
<script setup lang="ts">
// `title` é campo reservado do Slidev e não chega como prop: lê-se pelo objeto `frontmatter`.
// Ver docs/design-system.md → "Os campos que o Slidev não entrega ao layout".
const props = defineProps<{
  fonte?: string
  frontmatter?: Record<string, any>
}>()

const title = props.frontmatter?.title
</script>

<template>
  <div class="slidev-layout ds-destaque">
    <h1 v-if="title" v-html="title" />
    <slot />
    <p v-if="fonte" class="ds-small" v-html="fonte" />
  </div>
</template>

<style scoped>
.ds-destaque {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.ds-destaque :deep(h1) {
  max-width: 24ch;
  margin: 0;
  font-size: var(--ds-text-3xl);
}

.ds-destaque .ds-small {
  margin-top: var(--ds-space-5);
}
</style>
