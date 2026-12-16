import { ref, watch } from 'vue'

export type ThemeChoice = 'light' | 'dark'

const STORAGE_KEY = 'kehem-theme'

function readStored(): ThemeChoice | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function systemTheme(): ThemeChoice {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const stored = readStored()
/** The site theme. Follows the system at first load, then remembers the user's choice. */
export const theme = ref<ThemeChoice>(stored ?? systemTheme())
/** Whether the user made an explicit choice (false = still following the system). */
export const themeLocked = ref<boolean>(stored !== null)
export const themeReady = ref(false)

function paint() {
  document.documentElement.dataset.theme = theme.value
  const root = document.querySelector<HTMLElement>('.docs-root')
  if (root) root.dataset.theme = theme.value
}

export function applyTheme(next: ThemeChoice) {
  theme.value = next
  paint()
}

export function toggleTheme() {
  const next: ThemeChoice = theme.value === 'dark' ? 'light' : 'dark'
  themeLocked.value = true
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    /* storage may be unavailable in private mode */
  }
  applyTheme(next)
}

let initialised = false

/**
 * Called once from main.ts (before mount) and again from the docs shell.
 * Keeps the document, the persisted choice and the system preference in step.
 */
export function initTheme() {
  if (initialised) {
    paint()
    return
  }
  initialised = true

  // The pre-paint script in index.html already set data-theme; honour stored choices
  // and follow the system until the user picks something.
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  media.addEventListener?.('change', () => {
    if (themeLocked.value) return
    applyTheme(media.matches ? 'dark' : 'light')
  })

  watch(theme, paint)
  paint()
  themeReady.value = true
}
