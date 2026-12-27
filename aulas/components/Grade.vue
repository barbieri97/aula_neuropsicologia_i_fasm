<!--
  <Grade> — a caixa que organiza <Cartao> (ou qualquer coisa) em colunas.

  <Grade :cols="3">
    <Cartao titulo="Codificação">…</Cartao>
    <Cartao titulo="Armazenamento">…</Cartao>
    <Cartao titulo="Evocação">…</Cartao>
  </Grade>

  `:cols` precisa dos dois-pontos — sem eles o Vue passa a string "3".
-->
<script setup lang="ts">
withDefaults(defineProps<{ cols?: number }>(), { cols: 2 })
</script>

<template>
  <div class="ds-grade" :style="{ '--ds-cols': cols }">
    <slot />
  </div>
</template>

<style scoped>
.ds-grade {
  display: grid;
  gap: var(--ds-space-4);
  grid-template-columns: repeat(var(--ds-cols, 2), minmax(0, 1fr));
  align-items: stretch;
  margin: var(--ds-space-6) 0;
}
</style>
