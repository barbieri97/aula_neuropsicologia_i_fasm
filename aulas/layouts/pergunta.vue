<!--
  pergunta — prática de recuperação: a turma responde de memória antes de ver a resposta.

  ---
  layout: pergunta
  title: Que padrão de resultados separa a afasia de Broca da de Wernicke?
  instrucao: Responda por escrito, sem consultar as anotações.
  resposta: Fluência e compreensão falham em sentidos opostos.
  ---

  A `resposta` aparece no clique seguinte. `title`, `instrucao` e `resposta` aceitam HTML.
  No PDF para download a resposta sai visível.
-->
<script setup lang="ts">
// `title` é campo reservado do Slidev e não chega como prop: lê-se pelo objeto `frontmatter`.
// Ver docs/design-system.md → "Os campos que o Slidev não entrega ao layout".
const props = withDefaults(defineProps<{
  instrucao?: string
  resposta?: string
  frontmatter?: Record<string, any>
}>(), {
  instrucao: 'Responda por escrito, sem consultar as anotações.',
})

const title = props.frontmatter?.title
</script>

<template>
  <div class="slidev-layout ds-pergunta">
    <p class="instrucao" v-html="instrucao" />
    <h1 v-if="title" v-html="title" />
    <p v-if="resposta" v-click class="resposta" v-html="resposta" />
    <slot />
  </div>
</template>

<style scoped>
/* O fundo muda de propósito: a turma reconhece a hora de responder antes de ler. */
.ds-pergunta {
  background: var(--ds-surface);
  --ds-rule: var(--ds-funcao-suave);
}

.instrucao {
  margin-top: 0;
  color: var(--ds-accent);
  font-weight: 500;
}

.ds-pergunta :deep(h1) {
  max-width: 26ch;
  margin: var(--ds-space-5) 0 0;
  font-size: 2.8rem;
}

.resposta {
  margin-top: var(--ds-space-6);
  padding-top: var(--ds-space-4);
  border-top: var(--ds-border) solid var(--ds-rule);
  font-size: var(--ds-text-lg);
}
</style>
