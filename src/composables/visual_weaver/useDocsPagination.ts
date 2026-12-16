/**
 * Previous / next guide links and the direction of the page transition, derived
 * from the navigation config so the two always agree.
 */
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { DOCS_PAGES } from '@/config/visual_weaver/navigation'

export type TransitionName = 'docs-forward' | 'docs-back'

export function useDocsPagination() {
  const route = useRoute()
  const router = useRouter()

  const pageIndex = computed(() => DOCS_PAGES.findIndex((page) => page.name === route.name))

  const prevPage = computed(() =>
    pageIndex.value > 0 ? DOCS_PAGES[pageIndex.value - 1] : undefined,
  )

  const nextPage = computed(() =>
    pageIndex.value >= 0 && pageIndex.value < DOCS_PAGES.length - 1
      ? DOCS_PAGES[pageIndex.value + 1]
      : undefined,
  )

  /** Index of the guide a path resolves to, or -1 when it is not a docs page. */
  function indexOfPath(path: string): number {
    const name = router.resolve(path).name
    return DOCS_PAGES.findIndex((page) => page.name === name)
  }

  /**
   * Which way a move between two paths should slide: later guides slide in from
   * the right, earlier ones from the left, and anything else cross-fades forward.
   */
  function direction(fromPath: string, toPath: string): TransitionName {
    const from = indexOfPath(fromPath)
    const to = indexOfPath(toPath)
    if (from < 0 || to < 0 || from === to) return 'docs-forward'
    return to < from ? 'docs-back' : 'docs-forward'
  }

  return { prevPage, nextPage, pageIndex, direction }
}
