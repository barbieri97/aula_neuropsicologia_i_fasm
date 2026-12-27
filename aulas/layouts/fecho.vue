<!--
  fecho — o último slide: o que fica e o que vem.

  ---
  layout: fecho
  title: O que fica
  pontos:
    - Uma lesão mostra o que é necessário, não onde a função mora
  proximo: Aula 02
  ---

  `title`, os `pontos` e `proximo` aceitam HTML. O slot é o lugar das referências.
-->
<script setup lang="ts">
// `title` é campo reservado do Slidev e não chega como prop: lê-se pelo objeto `frontmatter`.
// Ver docs/design-system.md → "Os campos que o Slidev não entrega ao layout".
const props = defineProps<{
  pontos?: string[]
  proximo?: string
  frontmatter?: Record<string, any>
}>()

const title = props.frontmatter?.title
</script>

<template>
  <div class="slidev-layout ds-fecho">
    <h1 v-if="title" v-html="title" />

    <ul v-if="pontos?.length" class="pontos">
      <li v-for="(ponto, i) in pontos" :key="i" v-html="ponto" />
    </ul>

    <div class="extra"><slot /></div>

    <p v-if="proximo" class="proximo"><span class="ds-muted">A seguir:</span> <span v-html="proximo" /></p>
  </div>
</template>

<style scoped>
.ds-fecho {
  display: flex;
  flex-direction: column;
  padding-bottom: 2.8rem;
}

.slidev-layout .pontos {
  margin: 0;
  padding: 0;
  list-style: none;
}

.slidev-layout .pontos li {
  margin: 0;
  padding: var(--ds-space-4) 0;
  border-top: var(--ds-border) solid var(--ds-rule);
  font-size: var(--ds-text-lg);
}

.extra {
  color: var(--ds-muted);
  font-size: var(--ds-text-sm);
}

.proximo {
  margin: auto 0 0;
}
</style>
