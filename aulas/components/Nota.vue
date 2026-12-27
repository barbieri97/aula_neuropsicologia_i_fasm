<!--
  <Nota> — o aparte: não é o fio da aula, mas ajuda a usá-la.

  <Nota titulo="Na avaliação">

  Observe fluência, compreensão, repetição e nomeação.

  </Nota>

  tipo: info (padrão) · alerta (em azul-escuro, para o erro comum de interpretação).
  Não há versão terracota: essa cor é reservada para lesão e prejuízo.
-->
<script setup lang="ts">
withDefaults(defineProps<{
  tipo?: 'info' | 'alerta'
  titulo?: string
}>(), { tipo: 'info' })
</script>

<template>
  <aside class="ds-nota" :class="{ 'ds-escuro': tipo === 'alerta' }">
    <p v-if="titulo" class="titulo">{{ titulo }}</p>
    <div class="corpo"><slot /></div>
  </aside>
</template>

<style scoped>
.ds-nota {
  margin: var(--ds-space-4) 0;
  padding: var(--ds-space-4) var(--ds-space-5);
  border-radius: var(--ds-radius);
  background: var(--ds-surface);
  color: var(--ds-ink);
}

.ds-nota.ds-escuro {
  background: var(--ds-bg);
}

.titulo {
  margin: 0 0 var(--ds-space-1);
  color: var(--ds-accent);
  font-weight: 500;
}

.corpo :deep(> :first-child) { margin-top: 0; }
.corpo :deep(> :last-child) { margin-bottom: 0; }
</style>
