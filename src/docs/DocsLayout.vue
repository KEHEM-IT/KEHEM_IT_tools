<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter, RouterLink, RouterView } from 'vue-router'
import { DOCS_NAV, DOCS_PAGES } from './navigation'
import './theme.css'

const route = useRoute()
const router = useRouter()

/* ------------------------------------------------------------------ theme */

type ThemeChoice = 'light' | 'dark'
const THEME_KEY = 'kehem-docs-theme'

const theme = ref<ThemeChoice>('light')

function applyTheme(next: ThemeChoice) {
  theme.value = next
  document.documentElement.dataset.docsTheme = next
  const root = document.querySelector<HTMLElement>('.docs-root')
  if (root) root.dataset.theme = next
}

function toggleTheme() {
  const next: ThemeChoice = theme.value === 'dark' ? 'light' : 'dark'
  applyTheme(next)
  try {
    localStorage.setItem(THEME_KEY, next)
  } catch {
    /* storage may be unavailable in private mode */
  }
}

/* ------------------------------------------------------------------ search */

const searchInput = ref<HTMLInputElement | null>(null)
const query = ref('')
const searchOpen = ref(false)

const results = computed(() => {
  const term = query.value.trim().toLowerCase()
  if (!term) return []
  return DOCS_PAGES.filter((page) =>
    `${page.label} ${page.summary ?? ''}`.toLowerCase().includes(term),
  ).slice(0, 7)
})

function closeSearch() {
  searchOpen.value = false
  query.value = ''
}

function onSearchKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeSearch()
}

function focusSearch(event: KeyboardEvent) {
  const isShortcut =
    event.key === '/' || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')
  if (!isShortcut) return
  const target = event.target as HTMLElement | null
  const typing = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA'
  if (typing) return
  event.preventDefault()
  searchInput.value?.focus()
  searchOpen.value = true
}

/* --------------------------------------------------------------- mobile nav */

const navOpen = ref(false)

watch(
  () => route.fullPath,
  () => {
    navOpen.value = false
    closeSearch()
  },
)

/* ------------------------------------------------------------ on this page */

interface TocItem {
  id: string
  text: string
  level: number
}

const toc = ref<TocItem[]>([])
const activeHeading = ref('')
let observer: IntersectionObserver | null = null

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

function collectHeadings() {
  observer?.disconnect()
  observer = null
  toc.value = []
  activeHeading.value = ''

  const content = document.querySelector<HTMLElement>('.docs-page')
  if (!content) return

  // Headings inside the live editor, its options panel, previews or code samples
  // are content, not page structure — leave them out of the table of contents.
  const excluded =
    '.pg-mount, .pg-panel, .pg-preview, .pg-output, .code-tabs, pre, .docs-cards, .docs-callout, .docs-card'
  const headings = Array.from(content.querySelectorAll<HTMLElement>('h2, h3')).filter(
    (heading) => !heading.closest(excluded),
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

/* -------------------------------------------------------------- prev / next */

const pageIndex = computed(() => DOCS_PAGES.findIndex((page) => page.name === route.name))
const prevPage = computed(() => (pageIndex.value > 0 ? DOCS_PAGES[pageIndex.value - 1] : undefined))
const nextPage = computed(() =>
  pageIndex.value >= 0 && pageIndex.value < DOCS_PAGES.length - 1
    ? DOCS_PAGES[pageIndex.value + 1]
    : undefined,
)

/* ------------------------------------------------------------------- code */

function copyCode(button: HTMLElement) {
  const pre = button.closest('pre')
  const text = pre?.querySelector('code')?.textContent ?? ''
  const label = button.querySelector('span')

  const done = () => {
    if (!label) return
    button.classList.add('is-copied')
    label.textContent = 'Copied'
    window.setTimeout(() => {
      button.classList.remove('is-copied')
      label.textContent = 'Copy'
    }, 1600)
  }

  if (!navigator.clipboard?.writeText) return
  navigator.clipboard.writeText(text).then(done, () => {
    /* Clipboard blocked (insecure origin or denied permission) — nothing to show. */
  })
}

function decorateCodeBlocks() {
  const content = document.querySelector<HTMLElement>('.docs-page')
  if (!content) return

  for (const pre of Array.from(content.querySelectorAll<HTMLElement>('pre'))) {
    if (pre.querySelector('.copy-btn') || pre.closest('.code-tabs-body')) continue
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'copy-btn'
    button.innerHTML = '<i class="fa-regular fa-copy" aria-hidden="true"></i><span>Copy</span>'
    button.addEventListener('click', () => copyCode(button))
    pre.appendChild(button)
  }
}

/* ------------------------------------------------------------------ lifecycle */

watch(
  () => route.fullPath,
  async () => {
    await nextTick()
    collectHeadings()
    decorateCodeBlocks()
  },
)

onMounted(() => {
  let stored: string | null = null
  try {
    stored = localStorage.getItem(THEME_KEY)
  } catch {
    stored = null
  }
  if (stored === 'light' || stored === 'dark') {
    applyTheme(stored)
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    applyTheme(prefersDark ? 'dark' : 'light')
  }

  document.documentElement.dataset.docsTheme = theme.value
  window.addEventListener('keydown', focusSearch)

  void nextTick(() => {
    collectHeadings()
    decorateCodeBlocks()
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', focusSearch)
  observer?.disconnect()
  delete document.documentElement.dataset.docsTheme
})

function goToSearchResult(name: string) {
  closeSearch()
  void router.push({ name })
}
</script>

<template>
  <div class="docs-root" :data-theme="theme">
    <header class="docs-topbar">
      <button
        type="button"
        class="docs-icon-btn docs-nav-toggle"
        aria-label="Toggle documentation navigation"
        :aria-expanded="navOpen"
        @click="navOpen = !navOpen"
      >
        <i class="fa-solid fa-bars" aria-hidden="true"></i>
      </button>

      <RouterLink :to="{ name: 'home' }" class="docs-brand">
        <span class="docs-brand-mark"><i class="fa-sharp-duotone fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i></span>
        Visual Weaver
        <small>docs</small>
      </RouterLink>

      <span class="docs-topbar-spacer" />

      <div class="docs-search">
        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
        <input
          ref="searchInput"
          v-model="query"
          type="search"
          placeholder="Search the docs…"
          aria-label="Search documentation"
          @focus="searchOpen = true"
          @keydown="onSearchKeydown"
        />
        <kbd>/</kbd>

        <div v-if="searchOpen && query.trim()" class="docs-search-results" role="listbox">
          <RouterLink
            v-for="page in results"
            :key="page.name"
            :to="{ name: page.name }"
            role="option"
            @click="goToSearchResult(page.name)"
          >
            <i :class="`fa-solid fa-${page.icon}`" aria-hidden="true"></i>
            <span>
              {{ page.label }}
              <small v-if="page.summary">{{ page.summary }}</small>
            </span>
          </RouterLink>
          <p v-if="!results.length" class="pg-note" style="padding: 0.5rem 0.6rem">
            No guide matches “{{ query }}”.
          </p>
        </div>
      </div>

      <RouterLink :to="{ name: 'vw-playground' }" class="docs-link-btn is-primary">
        <i class="fa-solid fa-flask-vial" aria-hidden="true"></i>
        Playground
      </RouterLink>

      <a
        class="docs-icon-btn"
        href="https://github.com/KEHEM-IT/Visual-Weaver"
        target="_blank"
        rel="noreferrer"
        aria-label="Visual Weaver on GitHub"
        title="Source on GitHub"
      >
        <i class="fa-brands fa-github" aria-hidden="true"></i>
      </a>

      <button
        type="button"
        class="docs-icon-btn"
        :aria-pressed="theme === 'dark'"
        :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
        :title="theme === 'dark' ? 'Light theme' : 'Dark theme'"
        @click="toggleTheme"
      >
        <i :class="theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon'" aria-hidden="true"></i>
      </button>
    </header>

    <div class="docs-shell">
      <aside class="docs-sidebar" :class="{ 'is-open': navOpen }">
        <nav v-for="group in DOCS_NAV" :key="group.title" class="docs-group" :aria-label="group.title">
          <h2 class="docs-group-title">
            <i :class="`fa-solid fa-${group.icon}`" aria-hidden="true"></i>
            {{ group.title }}
          </h2>
          <ul>
            <li v-for="item in group.items" :key="item.name">
              <RouterLink :to="{ name: item.name }">
                <i :class="`fa-solid fa-${item.icon}`" aria-hidden="true"></i>
                {{ item.label }}
              </RouterLink>
            </li>
          </ul>
        </nav>
      </aside>

      <main class="docs-main" id="docs-content" tabindex="-1">
        <article class="docs-page">
          <nav class="docs-breadcrumb" aria-label="Breadcrumb">
            <RouterLink :to="{ name: 'vw-overview' }">Documentation</RouterLink>
            <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
            <span>{{ route.meta.title }}</span>
          </nav>

          <RouterView v-slot="{ Component }">
            <Transition name="docs-fade" mode="out-in">
              <component :is="Component" :key="route.path" />
            </Transition>
          </RouterView>

          <nav v-if="prevPage || nextPage" class="docs-prevnext" aria-label="Guide navigation">
            <RouterLink v-if="prevPage" :to="{ name: prevPage.name }">
              <small><i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Previous</small>
              {{ prevPage.label }}
            </RouterLink>
            <span v-else />
            <RouterLink v-if="nextPage" class="is-next" :to="{ name: nextPage.name }">
              <small>Next <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></small>
              {{ nextPage.label }}
            </RouterLink>
          </nav>
        </article>
      </main>

      <aside v-if="toc.length" class="docs-toc" aria-label="On this page">
        <h2 class="docs-group-title">
          <i class="fa-solid fa-list-ul" aria-hidden="true"></i>
          On this page
        </h2>
        <ul>
          <li v-for="item in toc" :key="item.id" :class="{ 'is-sub': item.level === 3 }">
            <a :href="`#${item.id}`" :class="{ 'is-active': activeHeading === item.id }">
              {{ item.text }}
            </a>
          </li>
        </ul>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.docs-toc {
  position: sticky;
  top: var(--docs-topbar-h);
  align-self: start;
  max-height: calc(100vh - var(--docs-topbar-h));
  overflow-y: auto;
  padding: 2.4rem 1.2rem 3rem 0;
  scrollbar-width: thin;
  display: none;
}

.docs-toc ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 1px; }

.docs-toc a {
  display: block;
  padding: 0.3rem 0.55rem;
  font-size: 0.815rem;
  line-height: 1.45;
  color: var(--docs-muted);
  text-decoration: none;
  border-left: 2px solid transparent;
  border-radius: 0 6px 6px 0;
  transition: color 0.14s, border-color 0.14s, background 0.14s;
}

.docs-toc a:hover { color: var(--docs-ink); background: var(--docs-surface-2); }

.docs-toc a.is-active {
  color: var(--docs-accent-ink);
  border-left-color: var(--docs-accent);
  background: var(--docs-accent-soft);
  font-weight: 600;
}

.docs-toc li.is-sub a { padding-left: 1.15rem; font-size: 0.78rem; }

.docs-fade-enter-active,
.docs-fade-leave-active { transition: opacity 0.12s ease, transform 0.12s ease; }
.docs-fade-enter-from { opacity: 0; transform: translateY(4px); }
.docs-fade-leave-to { opacity: 0; }

@media (min-width: 1280px) {
  .docs-shell { grid-template-columns: var(--docs-sidebar-w) minmax(0, 1fr) 232px; }
  .docs-toc { display: block; }
  .docs-main { padding-right: 1.5rem; }
}
</style>
