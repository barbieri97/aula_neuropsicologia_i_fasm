/**
 * As partes da aula, lidas dos próprios slides `layout: secao`.
 *
 * Ninguém numera nada na mão: criar, mover ou apagar um slide `secao` renumera a aula e
 * redesenha a trilha. `atual` é a parte do slide em que o componente está (0 = antes da
 * primeira seção).
 */
import { useNav, useSlideContext } from '@slidev/client'
import { computed } from 'vue'

/** O `title` aceita HTML; na trilha só cabe o texto. */
const semHtml = (s: unknown) => String(s ?? '').replace(/<[^>]+>/g, '')

export function usePartes () {
  const { slides } = useNav()
  const { $page } = useSlideContext()

  const secoes = computed(() => slides.value
    .filter(s => s.meta?.slide?.frontmatter?.layout === 'secao')
    .map((s) => {
      const fm = s.meta.slide.frontmatter
      return { no: s.no, nome: semHtml(fm.curto ?? fm.title) }
    }))

  const atual = computed(() => secoes.value.filter(s => s.no <= $page.value).length)

  return { secoes, atual }
}
