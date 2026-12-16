/**
 * The documentation sidebar drawer (below 860px): open state, outside-click and
 * Escape dismissal, and the body scroll lock that keeps the page still behind it.
 */
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

export const SIDEBAR_ID = 'docs-sidebar'

export function useDocsDrawer() {
  const route = useRoute()
  const navOpen = ref(false)
  const navToggleEl = ref<HTMLElement | null>(null)

  watch(
    () => route.fullPath,
    () => {
      navOpen.value = false
    },
  )

  /** The drawer covers the page on phones, so stop the page scrolling behind it. */
  watch(navOpen, (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
  })

  /**
   * Dismiss on a click outside the drawer — anywhere in the page, on the topbar,
   * or on the scrim. The toggle button is excluded so its own click can flip the
   * state instead of closing and reopening it.
   */
  function onPointerDown(event: PointerEvent) {
    if (!navOpen.value) return
    const target = event.target as Node | null
    if (!target) return
    if (navToggleEl.value?.contains(target)) return
    if (document.getElementById(SIDEBAR_ID)?.contains(target)) return
    navOpen.value = false
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && navOpen.value) navOpen.value = false
  }

  onMounted(() => {
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeydown)
  })

  onBeforeUnmount(() => {
    document.removeEventListener('pointerdown', onPointerDown)
    document.removeEventListener('keydown', onKeydown)
    document.body.style.overflow = ''
  })

  return { navOpen, navToggleEl, closeDrawer: () => (navOpen.value = false) }
}
