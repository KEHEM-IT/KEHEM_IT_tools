/**
 * Docs search: the query, the open/closed state of the results panel and the
 * keyboard shortcut (`/` or Ctrl/⌘ + K) that focuses the field.
 *
 * The page list is passed in, so the same composable serves every tool's docs.
 */
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import type { DocsNavLink } from '@/config/docs'

export function useDocsSearch(pages: DocsNavLink[]) {
  const searchInput = ref<HTMLInputElement | null>(null)
  const query = ref('')
  const searchOpen = ref(false)

  const results = computed(() => {
    const term = query.value.trim().toLowerCase()
    if (!term) return []
    return pages
      .filter((page) => `${page.label} ${page.summary ?? ''}`.toLowerCase().includes(term))
      .slice(0, 7)
  })

  function closeSearch() {
    searchOpen.value = false
    query.value = ''
  }

  function onSearchKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') closeSearch()
  }

  /** Opens the panel, then focuses the field once it exists (mobile button path). */
  async function openSearch() {
    searchOpen.value = true
    await nextTick()
    searchInput.value?.focus()
  }

  function focusSearch(event: KeyboardEvent) {
    const isShortcut =
      event.key === '/' || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')
    if (!isShortcut) return
    const target = event.target as HTMLElement | null
    const typing =
      target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable
    if (typing) return
    event.preventDefault()
    void openSearch()
  }

  onMounted(() => window.addEventListener('keydown', focusSearch))
  onBeforeUnmount(() => window.removeEventListener('keydown', focusSearch))

  return {
    searchInput,
    query,
    searchOpen,
    results,
    closeSearch,
    onSearchKeydown,
    openSearch,
  }
}
