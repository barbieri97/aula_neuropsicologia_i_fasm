<!--
  <Cartao> — um conceito com título. Vive dentro de <Grade>.

  <Cartao titulo="Atenção sustentada">

  Manter o foco ao longo do tempo.

  </Cartao>

  `rotulo` é uma linha discreta acima do título. `destaque` marca um cartão por grade.
-->
<script setup lang="ts">
defineProps<{
  rotulo?: string
  titulo?: string
  destaque?: boolean
}>()
</script>

<template>
  <div class="ds-cartao" :class="{ destaque }">
    <p v-if="rotulo" class="rotulo">{{ rotulo }}</p>
    <p v-if="titulo" class="titulo">{{ titulo }}</p>
    <div class="corpo"><slot /></div>
  </div>
</template>

<style scoped>
.ds-cartao {
  padding: var(--ds-space-4) var(--ds-space-5);
  border: var(--ds-border) solid var(--ds-rule);
  border-radius: var(--ds-radius);
}

.ds-cartao.destaque {
  border-color: var(--ds-surface);
  background: var(--ds-surface);
}

.rotulo {
  margin: 0;
  color: var(--ds-muted);
  font-size: var(--ds-text-sm);
}

.titulo {
  margin: 0 0 var(--ds-space-2);
  color: var(--ds-titulo);
  font-weight: 500;
}

.corpo {
  font-size: var(--ds-text-sm);
}

.corpo :deep(> :first-child) { margin-top: 0; }
.corpo :deep(> :last-child) { margin-bottom: 0; }
</style>
