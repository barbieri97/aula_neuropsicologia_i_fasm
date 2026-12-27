<!--
  <Termo> — a definição formal de um conceito. O bloco que a turma copia.

  <Termo palavra="Afasia" origem="do grego, sem fala">

  Alteração adquirida da linguagem, causada por lesão cerebral.

  </Termo>
-->
<script setup lang="ts">
defineProps<{
  palavra?: string
  origem?: string
}>()
</script>

<template>
  <dl class="ds-termo">
    <dt>{{ palavra }} <span v-if="origem" class="origem">{{ origem }}</span></dt>
    <dd><slot /></dd>
  </dl>
</template>

<style scoped>
.ds-termo {
  margin: var(--ds-space-5) 0;
  padding: var(--ds-space-4) 0;
  border-top: var(--ds-border) solid var(--ds-rule);
  border-bottom: var(--ds-border) solid var(--ds-rule);
}

dt {
  color: var(--ds-titulo);
  font-size: var(--ds-text-xl);
  font-weight: 500;
}

.origem {
  margin-left: var(--ds-space-2);
  color: var(--ds-muted);
  font-size: var(--ds-text-sm);
  font-weight: 400;
}

dd {
  margin: var(--ds-space-2) 0 0;
}

dd :deep(> :first-child) { margin-top: 0; }
dd :deep(> :last-child) { margin-bottom: 0; }
</style>
