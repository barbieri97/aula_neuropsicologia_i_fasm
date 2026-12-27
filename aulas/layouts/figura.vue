<!--
  figura — imagem de um lado, texto do outro. Para quando a imagem é o argumento.

  ---
  layout: figura
  imagem: /ressonancia.png
  legenda: Corte axial. Fonte da imagem.
  lado: direita        # onde fica a IMAGEM (padrão: direita)
  ajuste: contain      # contain (padrão, mostra inteira) | cover
  alt: Descrição da imagem para leitor de tela
  ---

  # O título vai no markdown

  `/arquivo.png` procura em `aulas/public/arquivo.png`. `legenda` aceita HTML.

  O campo se chama `imagem` e não `src` de propósito: `src` é reservado pelo Slidev
  (importa outro .md) e faria o slide sumir, sem erro. Para o mapa do cérebro, use <Cerebro>.
-->
<script setup lang="ts">
// `asset()` é obrigatório em caminho que chega por prop — o porquê está em aulas/lib/asset.ts.
import { asset } from '../lib/asset'

const props = withDefaults(defineProps<{
  imagem?: string
  legenda?: string
  alt?: string
  lado?: 'direita' | 'esquerda'
  ajuste?: 'contain' | 'cover'
}>(), {
  alt: '',
  lado: 'direita',
  ajuste: 'contain',
})

const arquivo = asset(props.imagem)
</script>

<template>
  <div class="slidev-layout ds-figura" :class="`img-${lado}`">
    <div class="texto"><slot /></div>
    <figure>
      <img v-if="arquivo" :src="arquivo" :style="{ objectFit: ajuste }" :alt="alt">
      <figcaption v-if="legenda" class="ds-small" v-html="legenda" />
    </figure>
  </div>
</template>

<style scoped>
.ds-figura {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--ds-space-7);
  align-items: center;
}

/* A ordem visual muda; no DOM o texto continua vindo primeiro, para leitor de tela. */
.ds-figura.img-esquerda .texto {
  order: 2;
}

figure {
  margin: 0;
}

figure img {
  width: 100%;
  max-height: 350px;
}

figcaption {
  margin-top: var(--ds-space-3);
}
</style>
