<!--
  <Fonte> — o crédito no pé do slide, logo acima da trilha.

  <Fonte>Autor, <em>Obra</em>, ano</Fonte>

  Fica em `position: absolute`, então não empurra o conteúdo: pode aparecer em
  qualquer posição do markdown do slide.
-->
<template>
  <p class="ds-fonte">
    <slot />
  </p>
</template>

<style scoped>
.slidev-layout .ds-fonte {
  position: absolute;
  left: var(--ds-pad-x);
  right: var(--ds-pad-x);
  bottom: 3.6rem;
  margin: 0;
  max-width: none;
  color: var(--ds-muted);
  font-size: var(--ds-text-xs);
  line-height: var(--ds-leading-normal);
}
</style>
