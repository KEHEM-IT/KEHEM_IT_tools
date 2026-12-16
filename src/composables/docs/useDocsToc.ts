/**
 * "On this page" rail: collects the `h2` / `h3` headings of the current docs page
 * and tracks the one currently in view with an IntersectionObserver.
 */
import { onBeforeUnmount, ref } from 'vue'

export interface TocItem {
  id: string
  text: string
  level: 2 | 3
}

/**
 * Headings inside an embedded editor island, its options panel, previews, code
 * samples and callout/card surfaces are content, not page structure — they stay
 * out of the rail. Tools mark their own panels with `data-ke-toc-skip`.
 */
const EXCLUDED = [
  '[data-ke-toc-skip]',
  '[data-ke-island]',
  '.code-tabs',
  'pre',
  '.ke-cards',
  '.ke-callout',
  '.ke-card',
].join(', ')

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

export function useDocsToc() {
  const toc = ref<TocItem[]>([])
  const activeHeading = ref('')
  let observer: IntersectionObserver | null = null

  function disconnect() {
    observer?.disconnect()
    observer = null
  }

  /** Called whenever the rendered page changes. */
  function collectHeadings() {
    disconnect()
    toc.value = []
    activeHeading.value = ''

    const content = document.querySelector<HTMLElement>('.docs-page')
    if (!content) return

    const headings = Array.from(content.querySelectorAll<HTMLElement>('h2, h3')).filter(
      (heading) => !heading.closest(EXCLUDED),
    )

    const items: TocItem[] = []
    for (const heading of headings) {
      const text = heading.dataset.tocText ?? heading.textContent?.replace(/¶|#/g, '').trim() ?? ''
      if (!text) continue
      const id = heading.id || slugify(text)
      heading.id = id
      heading.dataset.tocText = text
      items.push({ id, text, level: heading.tagName === 'H2' ? 2 : 3 })
    }

    toc.value = items
    if (!items.length) return

    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length) activeHeading.value = visible[0]!.target.id
      },
      { rootMargin: '-72px 0px -70% 0px', threshold: 0 },
    )

    for (const item of items) {
      const element = document.getElementById(item.id)
      if (element) observer.observe(element)
    }
  }

  onBeforeUnmount(disconnect)

  return { toc, activeHeading, collectHeadings, disconnect }
}
