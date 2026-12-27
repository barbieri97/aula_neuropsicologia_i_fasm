<!--
  roteiro — o índice da aula, ou uma lista curta de tópico + explicação.

  ---
  layout: roteiro
  title: Roteiro
  itens:
    - { tema: Origens, desc: dos primeiros casos ao laboratório }
    - Sistemas funcionais
  atual: 2
  inicio: 5      # opcional: o número do primeiro item, para lista que continua de outro slide
  ---

  Cada item é um texto ou `{ tema, desc }` (com HTML). `atual` marca onde a aula está.
-->
<script setup lang="ts">
// `title` é campo reservado do Slidev e não chega como prop: lê-se pelo objeto `frontmatter`.
// Ver docs/design-system.md → "Os campos que o Slidev não entrega ao layout".
const props = withDefaults(defineProps<{
  itens?: (string | { tema?: string, desc?: string })[]
  atual?: number
  inicio?: number
  frontmatter?: Record<string, any>
}>(), { inicio: 1 })

const title = props.frontmatter?.title

const lista = (props.itens ?? []).map(item =>
  typeof item === 'string' ? { tema: item, desc: '' } : item,
)
</script>

<template>
  <div class="slidev-layout ds-roteiro">
    <h1 v-if="title" v-html="title" />

    <ol class="lista">
      <li v-for="(item, i) in lista" :key="i" :class="{ atual: atual === i + 1 }">
        <span class="num">{{ inicio + i }}</span>
        <span>
          <span class="tema" v-html="item.tema" />
          <span v-if="item.desc" class="desc" v-html="item.desc" />
        </span>
      </li>
    </ol>

    <slot />
  </div>
</template>

<style scoped>
.slidev-layout .lista {
  margin: 0;
  padding: 0;
  list-style: none;
}

.slidev-layout .lista li {
  display: grid;
  grid-template-columns: 3rem minmax(0, 1fr);
  margin: 0;
  padding: var(--ds-space-3) 0;
  border-top: var(--ds-border) solid var(--ds-rule);
}

.num,
.desc {
  color: var(--ds-muted);
}

.desc {
  display: block;
  font-size: var(--ds-text-sm);
}

.atual .num,
.atual .tema {
  color: var(--ds-accent);
  font-weight: 500;
}
</style>
