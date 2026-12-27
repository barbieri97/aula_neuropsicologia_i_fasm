<!--
  <Pessoa> — quem é essa gente que a aula cita.

  <Pessoa nome="Paul Broca" papel="1824–1880, médico e anatomista" foto="/broca.jpg">

  Associou a perda da fala a lesões do lobo frontal esquerdo.

  </Pessoa>

  Sem `foto`, entra um monograma com a inicial — assim uma grade de pessoas não
  fica torta quando você só tem retrato de algumas.
-->
<script setup lang="ts">
// `asset()` é obrigatório em caminho que chega por prop — sem ele a imagem some quando o
// site é publicado em subdiretório. O porquê está em aulas/lib/asset.ts.
import { asset } from '../lib/asset'

const props = defineProps<{
  nome?: string
  papel?: string
  foto?: string
}>()

const inicial = (props.nome ?? '?').trim().charAt(0).toUpperCase()
const src = asset(props.foto)
</script>

<template>
  <div class="ds-pessoa">
    <img v-if="src" :src="src" :alt="nome" class="retrato">
    <span v-else class="retrato monograma" aria-hidden="true">{{ inicial }}</span>

    <div class="texto">
      <p class="nome">{{ nome }}</p>
      <p v-if="papel" class="papel">{{ papel }}</p>
      <div class="corpo"><slot /></div>
    </div>
  </div>
</template>

<style scoped>
.ds-pessoa {
  display: flex;
  gap: var(--ds-space-4);
  align-items: flex-start;
  margin: var(--ds-space-4) 0;
}

.retrato {
  flex: none;
  width: 4.5rem;
  height: 4.5rem;
  border-radius: 50%;
  object-fit: cover;
}

.monograma {
  display: grid;
  place-items: center;
  background: var(--ds-surface);
  color: var(--ds-accent);
  font-size: var(--ds-text-xl);
}

.nome {
  margin: 0;
  color: var(--ds-titulo);
  font-weight: 500;
}

.papel {
  margin: 0;
  color: var(--ds-muted);
  font-size: var(--ds-text-sm);
}

.corpo {
  margin-top: var(--ds-space-2);
  font-size: var(--ds-text-sm);
}

.corpo :deep(> :first-child) { margin-top: 0; }
.corpo :deep(> :last-child) { margin-bottom: 0; }
</style>
