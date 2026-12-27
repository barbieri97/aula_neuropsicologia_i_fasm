<!--
  <Cerebro> — o mapa das áreas de Brodmann, para mostrar ONDE fica aquilo de que o slide fala.

  <Cerebro :lesao="[44, 45]" conjunto="frontal" />
  <Cerebro vista="medial" :areas="[28, 34, 35, 36]" />

  vista     lateral (padrão) | medial
  areas     números das áreas em azul: função ou estrutura
  lesao     números das áreas em terracota: lesão
  conjunto  um lobo inteiro em azul-claro, como contexto:
            frontal | parietal | temporal | occipital | limbico
  descricao texto para leitor de tela; sem ele, é montado a partir das áreas

  Em slide azul-escuro (capa, secao) as cores se adaptam sozinhas.

  Os desenhos são do atlas do ZscorePro (aulas/lib/brodmann-*.svg). Cada área é um <path>
  com `data-ba`; os sulcos e os números são um <path> só, `*-tracado`.
-->
<script setup lang="ts">
import { computed, useId } from 'vue'
import lateralSvg from '../lib/brodmann-lateral.svg?raw'
import medialSvg from '../lib/brodmann-medial.svg?raw'

type Vista = 'lateral' | 'medial'
type Conjunto = 'frontal' | 'parietal' | 'temporal' | 'occipital' | 'limbico'

const props = withDefaults(defineProps<{
  vista?: Vista
  areas?: (number | string)[]
  lesao?: (number | string)[]
  conjunto?: Conjunto
  descricao?: string
}>(), {
  vista: 'lateral',
  areas: () => [],
  lesao: () => [],
})

// Os mesmos grupos da lista de áreas do atlas.
const CONJUNTOS: Record<Conjunto, number[]> = {
  frontal: [4, 6, 8, 9, 10, 11, 12, 44, 45, 46, 47],
  parietal: [1, 2, 3, 5, 7, 39, 40, 43],
  temporal: [20, 21, 22, 37, 38, 41, 42],
  occipital: [17, 18, 19],
  limbico: [23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36],
}

function ler (svg: string) {
  const attr = (tag: string, nome: string) => new RegExp(`\\s${nome}="([^"]*)"`).exec(tag)?.[1] ?? ''
  const paths = svg.match(/<path[^>]*>/g) ?? []
  return {
    viewBox: attr(svg, 'viewBox'),
    areas: paths.filter(p => attr(p, 'data-ba')).map(p => ({ ba: attr(p, 'data-ba'), nome: attr(p, 'data-nome'), d: attr(p, 'd') })),
    tracado: attr(paths.find(p => attr(p, 'id').endsWith('-tracado')) ?? '', 'd'),
  }
}

const mapas = { lateral: ler(lateralSvg), medial: ler(medialSvg) }
const mapa = computed(() => mapas[props.vista])

const papel = (ba: string) => {
  if (props.lesao.map(String).includes(ba)) return 'lesao'
  if (props.areas.map(String).includes(ba)) return 'funcao'
  if (props.conjunto && CONJUNTOS[props.conjunto].map(String).includes(ba)) return 'contexto'
  return 'neutra'
}

// As áreas destacadas são desenhadas por último, para a borda delas não ficar por baixo.
const ORDEM = ['neutra', 'contexto', 'funcao', 'lesao']
const pintadas = computed(() => mapa.value.areas
  .map(a => ({ ...a, papel: papel(a.ba) }))
  .sort((a, b) => ORDEM.indexOf(a.papel) - ORDEM.indexOf(b.papel)))
const fortes = computed(() => pintadas.value.filter(a => a.papel === 'funcao' || a.papel === 'lesao'))

// Área que não existe nesta vista não pode sumir calada: a 44 só está na lateral, a 28 só na medial.
for (const n of [...props.areas, ...props.lesao]) {
  if (!mapa.value.areas.some(a => a.ba === String(n)))
    console.warn(`<Cerebro>: a área ${n} não existe na vista ${props.vista}`)
}

const rotulo = computed(() => {
  if (props.descricao) return props.descricao
  const lista = (xs: (number | string)[]) => xs.join(', ')
  return [
    `Cérebro, vista ${props.vista}`,
    props.conjunto && `conjunto ${props.conjunto}`,
    props.areas.length && `áreas de Brodmann ${lista(props.areas)}`,
    props.lesao.length && `lesão nas áreas ${lista(props.lesao)}`,
  ].filter(Boolean).join('; ')
})

const clip = `cerebro-${useId()}`
</script>

<template>
  <svg class="ds-cerebro" :viewBox="mapa.viewBox" role="img" :aria-label="rotulo">
    <defs>
      <clipPath :id="clip">
        <path v-for="a in fortes" :key="a.ba" :d="a.d" clip-rule="evenodd" />
      </clipPath>
      <!-- Dilatar e contrair na mesma medida: fecha frestas estreitas sem crescer o contorno. -->
      <filter :id="`${clip}-frestas`" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
        <feMorphology operator="dilate" radius="10" />
        <feMorphology operator="erode" radius="10" />
      </filter>
    </defs>
    <g fill-rule="evenodd">
      <!-- O desenho deixa frestas entre as áreas, sob o tracejado pré-frontal. Esta camada as cobre. -->
      <g :filter="`url(#${clip}-frestas)`" aria-hidden="true">
        <path v-for="a in pintadas" :key="a.ba" :d="a.d" class="area" :class="a.papel" />
      </g>
      <path v-for="a in pintadas" :key="a.ba" :d="a.d" class="area" :class="a.papel" />
      <path :d="mapa.tracado" class="tracado" />
      <!-- O mesmo traçado, claro, só por cima das áreas fortes: sem isto o número some. -->
      <path v-if="fortes.length" :d="mapa.tracado" class="tracado claro" :clip-path="`url(#${clip})`" />
    </g>
  </svg>
</template>

<style scoped>
.ds-cerebro {
  display: block;
  width: 100%;
  height: auto;
  max-height: 100%;
}

.area {
  stroke-width: 3;
  stroke-linejoin: round;
}

.neutra { fill: var(--ds-surface); stroke: var(--ds-surface); }
.contexto { fill: var(--ds-funcao-suave); stroke: var(--ds-funcao-suave); }
.funcao { fill: var(--ds-funcao); stroke: var(--ds-funcao); }
.lesao { fill: var(--ds-lesao); stroke: var(--ds-lesao); }

.tracado { fill: var(--ds-sulco); }
.tracado.claro { fill: var(--ds-bg); }
</style>
