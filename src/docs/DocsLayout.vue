<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter, RouterLink, RouterView } from 'vue-router'
import { DOCS_NAV, DOCS_PAGES } from './navigation'
import { theme, toggleTheme, initTheme } from '@/composables/useTheme'
import './theme.css'
import { iconClass } from './icons'
import { detectLanguage, highlightCode } from './codeTheme'

const route = useRoute()
const router = useRouter()

initTheme()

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

/* --------------------------------------------------------------- mobile nav */

const navOpen = ref(false)
const navToggleEl = ref<HTMLElement | null>(null)

watch(
  () => route.fullPath,
  () => {
    navOpen.value = false
    closeSearch()
  },
)

/** The drawer covers the page on phones, so stop the page scrolling behind it. */
watch(navOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

/**
 * Dismiss the drawer on a click outside it — anywhere in the page, on the
 * topbar, or on the scrim. The toggle button is excluded so its own click can
 * flip the state instead of close-then-reopen.
 */
function onDocumentPointerDown(event: PointerEvent) {
  if (!navOpen.value) return
  const target = event.target as Node | null
  if (!target) return
  if (navToggleEl.value?.contains(target)) return
  if (document.getElementById('docs-sidebar')?.contains(target)) return
  navOpen.value = false
}

function onDocumentKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && navOpen.value) navOpen.value = false
}

onMounted(() => {
  document.addEventListener('pointerdown', onDocumentPointerDown)
  document.addEventListener('keydown', onDocumentKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  document.removeEventListener('keydown', onDocumentKeydown)
})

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

  // Headings inside the live editor, its options panel, previews, code samples and
  // callout cards are content, not page structure — leave them out of the rail.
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

/* -------------------------------------------------------------- transitions */

const displayPath = ref(route.path)
const transitionName = ref<'docs-forward' | 'docs-back'>('docs-forward')
let pendingTimer: number | undefined

watch(
  () => route.path,
  (next, previous) => {
    const from = DOCS_PAGES.findIndex((page) => route.matched.some((m) => m.name === page.name))
    const previousName = router.resolve(previous).name
    const previousIndex = DOCS_PAGES.findIndex((page) => page.name === previousName)
    transitionName.value =
      from >= 0 && previousIndex >= 0 && from < previousIndex ? 'docs-back' : 'docs-forward'

    // The skeleton replaces the page, so the previous page's TOC must go with it.
    observer?.disconnect()
    observer = null
    toc.value = []
    activeHeading.value = ''

    window.clearTimeout(pendingTimer)
    pendingTimer = window.setTimeout(() => {
      const swap = () => {
        displayPath.value = next
        void nextTick(() => {
          collectHeadings()
          decorateCodeBlocks()
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
        })
      }
      // Keep the skeleton up until the lazy page chunk has arrived, so the page
      // never flashes an empty frame between the skeleton and the content.
      const page = router.currentRoute.value.matched.at(-1)?.components?.default as
        undefined | (() => Promise<unknown>)
      if (typeof page === 'function') {
        Promise.resolve(page() as Promise<unknown>).then(swap, swap)
      } else {
        swap()
      }
    }, 140)
  },
)

/* ------------------------------------------------------------- page actions */

const copyLink = ref<'idle' | 'done'>('idle')

function copyPageLink() {
  if (!navigator.clipboard?.writeText) return
  navigator.clipboard.writeText(window.location.href).then(
    () => {
      copyLink.value = 'done'
      window.setTimeout(() => (copyLink.value = 'idle'), 1600)
    },
    () => {
      /* Clipboard blocked. */
    },
  )
}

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
    // Tabs, the CodeBlock component and the playground output highlight themselves.
    if (pre.closest('.code-tabs-body') || pre.closest('.code-block') || pre.closest('.pg-output'))
      continue

    const code = pre.querySelector('code')
    if (code && !code.dataset.highlighted) {
      const source = code.textContent ?? ''
      code.innerHTML = highlightCode(source, detectLanguage(source))
      code.classList.add('hljs')
      code.dataset.highlighted = 'true'
    }

    if (pre.querySelector('.copy-btn')) continue

    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'copy-btn'
    button.innerHTML = '<i class="fa-regular fa-copy" aria-hidden="true"></i><span>Copy</span>'
    button.addEventListener('click', () => copyCode(button))
    pre.appendChild(button)
  }
}

/* ------------------------------------------------------------------ lifecycle */

onMounted(() => {
  window.addEventListener('keydown', focusSearch)
  void nextTick(() => {
    collectHeadings()
    decorateCodeBlocks()
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', focusSearch)
  window.clearTimeout(pendingTimer)
  observer?.disconnect()
})

function goToSearchResult(name: string) {
  closeSearch()
  void router.push({ name })
}
</script>

<template>
  <div class="docs-root" :data-theme="theme">
    <a class="docs-skip" href="#docs-content">Skip to content</a>

    <header class="docs-topbar">
      <button
        ref="navToggleEl"
        type="button"
        class="docs-icon-btn docs-nav-toggle"
        aria-label="Toggle documentation navigation"
        :aria-expanded="navOpen"
        aria-controls="docs-sidebar"
        @click="navOpen = !navOpen"
      >
        <i class="fa-solid fa-bars" aria-hidden="true"></i>
      </button>

      <RouterLink :to="{ name: 'home' }" class="docs-brand">
        <span class="docs-brand-mark"
          ><i class="fa-sharp-duotone fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i
        ></span>
        <span class="docs-brand-name">Visual Weaver</span>
        <small>docs</small>
      </RouterLink>

      <span class="docs-topbar-spacer" />

      <div class="docs-search" :class="{ 'is-open': searchOpen }">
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
            <i :class="iconClass(page.icon)" aria-hidden="true"></i>
            <span>
              {{ page.label }}
              <small v-if="page.summary">{{ page.summary }}</small>
            </span>
          </RouterLink>
          <p v-if="!results.length" class="docs-search-empty">No guide matches “{{ query }}”.</p>
        </div>
      </div>

      <button
        type="button"
        class="docs-icon-btn docs-search-btn"
        aria-label="Search documentation"
        @click="openSearch()"
      >
        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
      </button>

      <RouterLink :to="{ name: 'vw-playground' }" class="docs-link-btn is-primary docs-cta">
        <i class="fa-solid fa-flask-vial" aria-hidden="true"></i>
        <span>Playground</span>
      </RouterLink>

      <a
        class="docs-icon-btn docs-gh"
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
        <i
          :class="theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon'"
          aria-hidden="true"
        ></i>
      </button>
    </header>

    <Transition name="docs-scrim">
      <div v-if="navOpen" class="docs-scrim" aria-hidden="true" @click="navOpen = false" />
    </Transition>

    <div class="docs-shell">
      <aside id="docs-sidebar" class="docs-sidebar" :class="{ 'is-open': navOpen }">
        <nav
          v-for="group in DOCS_NAV"
          :key="group.title"
          class="docs-group"
          :aria-label="group.title"
        >
          <h2 class="docs-group-title">
            <i :class="iconClass(group.icon)" aria-hidden="true"></i>
            {{ group.title }}
          </h2>
          <ul>
            <li v-for="item in group.items" :key="item.name">
              <RouterLink :to="{ name: item.name }">
                <i :class="iconClass(item.icon)" aria-hidden="true"></i>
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

          <!-- Skeleton shown while the next page chunk loads; cross-fades into the page. -->
          <Transition name="docs-swap">
            <div
              v-if="displayPath !== route.path"
              key="skeleton"
              class="docs-skeleton"
              aria-hidden="true"
            >
              <div class="sk sk-line" style="width: 92px; height: 10px; margin-bottom: 0.9rem" />
              <div class="sk sk-title" />
              <div class="sk sk-sub" />
              <div class="sk" style="height: 15px; margin-bottom: 0.55rem" />
              <div class="sk" style="height: 15px; width: 88%; margin-bottom: 0.55rem" />
              <div class="sk" style="height: 15px; width: 62%; margin-bottom: 2rem" />
              <div class="sk" style="height: 108px; border-radius: 12px; margin-bottom: 1.6rem" />
              <div class="sk" style="height: 14px; width: 40%; margin-bottom: 0.9rem" />
              <div class="sk" style="height: 15px; margin-bottom: 0.55rem" />
              <div class="sk" style="height: 15px; width: 80%; margin-bottom: 0.55rem" />
              <div class="sk" style="height: 15px; width: 55%" />
            </div>

            <div v-else key="page" class="docs-slot">
              <RouterView v-slot="{ Component }">
                <Transition :name="transitionName" mode="out-in">
                  <component :is="Component" :key="route.path" />
                </Transition>
              </RouterView>
            </div>
          </Transition>

          <nav class="docs-prevnext" aria-label="Guide navigation">
            <RouterLink v-if="prevPage" :to="{ name: prevPage.name }">
              <small><i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Previous</small>
              {{ prevPage.label }}
            </RouterLink>
            <span v-else class="docs-prevnext-gap" />
            <RouterLink v-if="nextPage" class="is-next" :to="{ name: nextPage.name }">
              <small>Next <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></small>
              {{ nextPage.label }}
            </RouterLink>
          </nav>

          <footer class="docs-page-foot">
            <button type="button" class="docs-foot-btn" @click="copyPageLink">
              <i
                :class="copyLink === 'done' ? 'fa-solid fa-check' : 'fa-regular fa-link'"
                aria-hidden="true"
              ></i>
              {{ copyLink === 'done' ? 'Link copied' : 'Copy page link' }}
            </button>
            <a
              class="docs-foot-btn"
              :href="`https://github.com/KEHEM-IT/Visual-Weaver`"
              target="_blank"
              rel="noreferrer"
            >
              <i class="fa-brands fa-github" aria-hidden="true"></i>
              Visual Weaver source
            </a>
            <span class="docs-foot-version">Docs for visual-weaver 1.3.3</span>
          </footer>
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
.docs-skip {
  position: absolute;
  left: 0.75rem;
  top: -60px;
  z-index: 60;
  padding: 0.5rem 0.8rem;
  font-size: 0.82rem;
  font-weight: 600;
  color: #fff;
  background: var(--docs-accent);
  border-radius: 0 0 8px 8px;
  text-decoration: none;
  transition: top 0.15s ease;
}

.docs-skip:focus {
  top: 0;
}

.docs-search-btn {
  display: none;
}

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

.docs-toc ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1px;
}

.docs-toc a {
  display: block;
  padding: 0.3rem 0.55rem;
  font-size: 0.815rem;
  line-height: 1.45;
  color: var(--docs-muted);
  text-decoration: none;
  border-left: 2px solid transparent;
  border-radius: 0 6px 6px 0;
  transition:
    color 0.14s,
    border-color 0.14s,
    background 0.14s;
}

.docs-toc a:hover {
  color: var(--docs-ink);
  background: var(--docs-surface-2);
}

.docs-toc a.is-active {
  color: var(--docs-accent-ink);
  border-left-color: var(--docs-accent);
  background: var(--docs-accent-soft);
  font-weight: 600;
}

.docs-toc li.is-sub a {
  padding-left: 1.15rem;
  font-size: 0.78rem;
}

/* --------------------------------------------------------------- skeleton */

.docs-skeleton {
  padding-top: 0.2rem;
}

/* Skeleton <-> page cross-fade (overlap, not out-in, so there is never a blank frame). */
.docs-swap-enter-active,
.docs-swap-leave-active {
  transition: opacity 0.18s ease;
}

.docs-swap-enter-from,
.docs-swap-leave-to {
  opacity: 0;
}

/* Page <-> page slide, direction aware. */
.docs-forward-enter-active,
.docs-forward-leave-active,
.docs-back-enter-active,
.docs-back-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
  will-change: opacity, transform;
}

.docs-forward-enter-from {
  opacity: 0;
  transform: translateX(14px);
}

.docs-forward-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}

.docs-back-enter-from {
  opacity: 0;
  transform: translateX(-14px);
}

.docs-back-leave-to {
  opacity: 0;
  transform: translateX(10px);
}

@media (prefers-reduced-motion: reduce) {
  .docs-page-enter-active,
  .docs-page-leave-active,
  .docs-forward-enter-active,
  .docs-forward-leave-active,
  .docs-back-enter-active,
  .docs-back-leave-active {
    transition-duration: 0.01ms;
  }

  .docs-forward-enter-from,
  .docs-forward-leave-to,
  .docs-back-enter-from,
  .docs-back-leave-to,
  .docs-page-enter-from {
    transform: none;
  }
}

@media (min-width: 1280px) {
  .docs-shell {
    grid-template-columns: var(--docs-sidebar-w) minmax(0, 1fr) 232px;
  }

  /* The playground has no "On this page" column, so it takes the freed width. */
  .docs-shell:has(.pg-section) {
    grid-template-columns: var(--docs-sidebar-w) minmax(0, 1fr);
  }

  .docs-toc {
    display: block;
  }

  .docs-main {
    padding-right: 1.5rem;
  }
}

@media (max-width: 860px) {
  .docs-search {
    display: none;
  }

  .docs-search-btn {
    display: inline-grid;
  }
}

@media (max-width: 560px) {
  .docs-cta span {
    display: none;
  }

  .docs-cta {
    padding: 0 0.6rem;
  }

  .docs-gh {
    display: none;
  }
}
</style>
