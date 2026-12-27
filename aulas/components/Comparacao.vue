<!--
  <Comparacao> — quadros lado a lado, para ler dissociações: o que falha em um e se
  mantém no outro.

  <Comparacao
    :quadros="['Afasia de Broca', 'Afasia de Wernicke']"
    :linhas="[
      { funcao: 'Fluência', valores: ['- Prejudicada', '+ Preservada'] },
      { funcao: 'Compreensão', valores: ['+ Mais preservada', '- Prejudicada'] },
    ]"
  />

  O sinal no começo do valor diz o que ele é: `-` prejuízo (● terracota), `+` preservado
  (○ azul). Sem sinal, é texto neutro. A palavra é obrigatória: a cor sozinha não informa
  quem não a distingue.
-->
<script setup lang="ts">
defineProps<{
  quadros?: string[]
  linhas?: { funcao: string, valores: string[] }[]
}>()

function ler (valor: string) {
  const m = /^([+-])\s*(.*)$/.exec(valor)
  if (!m) return { estado: '', marca: false, texto: valor }
  return m[1] === '-'
    ? { estado: 'prejuizo', marca: true, texto: m[2] }
    : { estado: 'preservado', marca: true, texto: m[2] }
}
</script>

<template>
  <table class="ds-comparacao">
    <thead>
      <tr>
        <td />
        <th v-for="q in quadros" :key="q" scope="col">{{ q }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="l in linhas" :key="l.funcao">
        <th scope="row">{{ l.funcao }}</th>
        <td v-for="(v, i) in l.valores.map(ler)" :key="i" :class="v.estado">
          <span v-if="v.marca" class="marca" aria-hidden="true" />{{ v.texto }}
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.slidev-layout .ds-comparacao {
  font-size: var(--ds-text-base);
}

tbody th {
  color: var(--ds-ink);
  font-weight: 400;
}

/* Cheia = falhou, vazada = preservada. Desenhada em CSS: ● e ○ têm tamanhos diferentes na fonte. */
.marca {
  display: inline-block;
  width: 0.62em;
  height: 0.62em;
  margin-right: 0.5em;
  border: 2px solid currentColor;
  border-radius: 50%;
}

.prejuizo .marca {
  background: currentColor;
}

.prejuizo {
  color: var(--ds-lesao);
  font-weight: 500;
}

.preservado {
  color: var(--ds-funcao);
}
</style>
