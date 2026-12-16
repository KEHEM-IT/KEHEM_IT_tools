/**
 * The documentation sidebar drawer (below 860px). Thin preset over the shared
 * `useDrawer`, bound to the shell's sidebar id.
 */
import { useDrawer } from '@/composables/useDrawer'

export const SIDEBAR_ID = 'docs-sidebar'

export function useDocsDrawer() {
  const { open, toggleEl, close } = useDrawer({ panelId: SIDEBAR_ID })
  return { navOpen: open, navToggleEl: toggleEl, closeDrawer: close }
}
