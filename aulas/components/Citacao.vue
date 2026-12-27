<!--
  <Citacao> — a palavra de outra pessoa, com crédito, dentro de um slide com mais coisas.

  <Citacao autor="Nome do autor" fonte="Obra, ano">

  O texto citado.

  </Citacao>

  Para uma frase ocupando o slide inteiro, use o layout `destaque`.
-->
<script setup lang="ts">
defineProps<{
  autor?: string
  fonte?: string
}>()
</script>

<template>
  <figure class="ds-citacao">
    <blockquote><slot /></blockquote>
    <figcaption v-if="autor || fonte">
      {{ autor }}<span v-if="fonte" class="ds-muted"><template v-if="autor">, </template>{{ fonte }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.ds-citacao {
  margin: var(--ds-space-5) 0;
}

.slidev-layout .ds-citacao blockquote {
  margin: 0;
}

.ds-citacao :deep(p) {
  margin: 0;
}

figcaption {
  margin-top: var(--ds-space-2);
  font-size: var(--ds-text-sm);
}
</style>
