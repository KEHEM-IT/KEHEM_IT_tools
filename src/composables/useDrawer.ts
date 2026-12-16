/**
 * A dismissible panel — the mobile hamburger menu, the documentation sidebar
 * drawer, any flyout.
 *
 * Owns the open state and the three ways it closes: a navigation, a pointer
 * press outside it, and Escape. While it is open the page behind is locked so
 * nothing scrolls under the panel. Shared by the app chrome and every tool
 * shell, so the behaviour is the same everywhere.
 */
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

export interface DrawerOptions {
  /** Element id of the panel itself, used to tell an inside click from an outside one. */
  panelId: string
  /** Close when the route changes. Default true. */
  closeOnNavigate?: boolean
}

export function useDrawer({ panelId, closeOnNavigate = true }: DrawerOptions) {
  const route = useRoute()
  const open = ref(false)
  /** The button that toggles the panel; its own clicks are never treated as "outside". */
  const toggleEl = ref<HTMLElement | null>(null)

  if (closeOnNavigate) {
    watch(
      () => route.fullPath,
      () => {
        open.value = false
      },
    )
  }

  /** The panel covers the page on phones, so stop the page scrolling behind it. */
  watch(open, (next) => {
    document.body.style.overflow = next ? 'hidden' : ''
  })

  /**
   * Dismiss on a click outside the panel — anywhere in the page, on the header,
   * or on the scrim. The toggle button is excluded so its own click can flip the
   * state instead of closing and reopening it.
   */
  function onPointerDown(event: PointerEvent) {
    if (!open.value) return
    const target = event.target as Node | null
    if (!target) return
    if (toggleEl.value?.contains(target)) return
    if (document.getElementById(panelId)?.contains(target)) return
    open.value = false
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && open.value) open.value = false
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

  return { open, toggleEl, close: () => (open.value = false) }
}
