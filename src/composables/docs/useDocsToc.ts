/**
 * "On this page" rail: collects the `h2` / `h3` headings of the current docs page,
 * gives each one an id and a `#` link, and tracks which one is currently in view.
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

/**
 * A heading is "reached" once its top crosses this line under the sticky topbar.
 * It sits a little below the headings' `scroll-margin-top` (topbar + 1rem) so a
 * section that was just jumped to always counts as the one in view.
 */
function activeLine() {
  const topbar = document.querySelector<HTMLElement>('.docs-topbar')
  return (topbar?.getBoundingClientRect().height ?? 56) + 44
}

export function useDocsToc() {
  const toc = ref<TocItem[]>([])
  const activeHeading = ref('')
  let frame = 0
  let listening = false

  /**
   * Append the `#` permalink once; re-collecting a page must not add a second.
   * It is a pointer affordance only — hidden from assistive tech and out of the tab
   * order, because the "On this page" rail already gives keyboard access to every
   * section and the heading should still read as just its title.
   */
  function addAnchor(heading: HTMLElement, id: string) {
    if (heading.querySelector(':scope > .docs-anchor')) return
    const link = document.createElement('a')
    link.className = 'docs-anchor'
    link.href = `#${id}`
    link.textContent = '#'
    link.tabIndex = -1
    link.setAttribute('aria-hidden', 'true')
    heading.appendChild(link)
  }

  /**
   * The section in view is the last one whose heading has crossed the line under
   * the topbar. At the very bottom of the page the last section is the one on
   * screen even when its heading never reaches that line, so it wins there.
   */
  function updateActive() {
    frame = 0
    const items = toc.value
    if (!items.length) return

    const line = activeLine()
    let current = ''
    for (const item of items) {
      const heading = document.getElementById(item.id)
      if (heading && heading.getBoundingClientRect().top <= line) current = item.id
    }

    const scrolledToBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
    if (scrolledToBottom) current = items[items.length - 1]!.id

    activeHeading.value = current
  }

  function onScroll() {
    if (!frame) frame = window.requestAnimationFrame(updateActive)
  }

  function disconnect() {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    listening = false
    if (frame) {
      window.cancelAnimationFrame(frame)
      frame = 0
    }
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
      addAnchor(heading, id)
      items.push({ id, text, level: heading.tagName === 'H2' ? 2 : 3 })
    }

    toc.value = items
    if (!items.length) return

    if (!listening) {
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll)
      listening = true
    }
    updateActive()
  }

  onBeforeUnmount(disconnect)

  return { toc, activeHeading, collectHeadings, disconnect }
}
