<!--
  <LinhaDoTempo> — marcos em ordem: história da área ou etapas de um processo.

  <LinhaDoTempo :itens="[
    { quando: '1861', o_que: 'Paul Broca', desc: 'Lesão frontal esquerda e perda da fala' },
    { quando: '1874', o_que: 'Carl Wernicke' },
  ]" />

  `quando` é texto livre. `o_que` e `desc` aceitam HTML; `desc` é opcional.
-->
<script setup lang="ts">
defineProps<{
  itens?: { quando?: string, o_que?: string, desc?: string }[]
}>()
</script>

<template>
  <ol class="ds-linha">
    <li v-for="(item, i) in itens" :key="i">
      <span class="quando">{{ item.quando }}</span>
      <span>
        <span v-html="item.o_que" />
        <span v-if="item.desc" class="desc" v-html="item.desc" />
      </span>
    </li>
  </ol>
</template>

<style scoped>
.slidev-layout .ds-linha {
  margin: 0;
  padding: 0;
  list-style: none;
}

.slidev-layout .ds-linha li {
  display: grid;
  grid-template-columns: 7rem minmax(0, 1fr);
  margin: 0;
  padding: var(--ds-space-3) 0;
  border-top: var(--ds-border) solid var(--ds-rule);
}

.quando {
  color: var(--ds-accent);
  font-variant-numeric: tabular-nums;
}

.desc {
  display: block;
  color: var(--ds-muted);
  font-size: var(--ds-text-sm);
}
</style>
