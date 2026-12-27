<!--
  A trilha da aula: em que parte estamos, no pé de cada slide.

  Aparece sozinha a partir do primeiro `layout: secao` e lê os nomes de lá. Não há nada
  para configurar no deck. Fica fora da capa e do fecho, e some se a aula não tem seções.

  O nome do arquivo é do Slidev: `slide-top.vue` é desenhado por cima de cada slide (o
  `slide-bottom.vue` ficaria escondido atrás do fundo).
-->
<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'
import { usePartes } from './lib/partes'

const { $frontmatter } = useSlideContext()
const { secoes, atual } = usePartes()

const layout = computed(() => $frontmatter.layout)
const visivel = computed(() => atual.value > 0 && !['capa', 'fecho'].includes(layout.value))
</script>

<template>
  <ol v-if="visivel" class="trilha" :class="{ 'ds-escuro': layout === 'secao' }" aria-label="Partes da aula">
    <li
      v-for="(s, i) in secoes"
      :key="s.no"
      :class="{ vista: i + 1 < atual, atual: i + 1 === atual }"
      :aria-current="i + 1 === atual ? 'step' : undefined"
    >
      {{ s.nome }}
    </li>
  </ol>
</template>

<style scoped>
.trilha {
  position: absolute;
  right: var(--ds-pad-x);
  bottom: 1.3rem;
  left: var(--ds-pad-x);
  display: flex;
  gap: var(--ds-space-3);
  align-items: flex-end;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--ds-font-sans);
  pointer-events: none;
}

.trilha li {
  flex: 1 1 0;
  min-width: 0;
  padding-top: var(--ds-space-2);
  overflow: hidden;
  border-top: 2px solid var(--ds-rule);
  color: var(--ds-muted);
  font-size: var(--ds-text-xs);
  line-height: 1.3;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trilha li.vista {
  border-color: var(--ds-muted);
}

.trilha li.atual {
  border-top-width: 5px;
  border-color: var(--ds-titulo);
  color: var(--ds-titulo);
  font-weight: 500;
}
</style>
