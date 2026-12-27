<!--
  <Relacao> — o raciocínio central da disciplina: lesão → função → sintoma.

  <Relacao
    lesao="Giro frontal inferior esquerdo"
    funcao="Produção da fala"
    sintoma="Fala lenta, com esforço e poucas palavras"
  />

  Os três aceitam HTML. Combina com um <Cerebro> ao lado, mostrando a mesma lesão.
-->
<script setup lang="ts">
defineProps<{
  lesao?: string
  funcao?: string
  sintoma?: string
}>()
</script>

<template>
  <dl class="ds-relacao">
    <div v-if="lesao">
      <dt class="prejuizo">Lesão</dt>
      <dd v-html="lesao" />
    </div>
    <div v-if="funcao">
      <dt>Função</dt>
      <dd v-html="funcao" />
    </div>
    <div v-if="sintoma">
      <dt class="prejuizo">Sintoma</dt>
      <dd v-html="sintoma" />
    </div>
  </dl>
</template>

<style scoped>
.ds-relacao {
  margin: 0;
}

.ds-relacao > div {
  padding: var(--ds-space-4) 0;
}

.ds-relacao > div + div {
  border-top: var(--ds-border) solid var(--ds-rule);
}

dt {
  color: var(--ds-funcao);
  font-weight: 500;
}

dt.prejuizo {
  color: var(--ds-lesao);
}

dd {
  margin: 0;
}
</style>
