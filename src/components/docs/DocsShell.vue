<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import type { DocsShellConfig } from '@/config/docs'
import { flattenNav } from '@/config/docs'
import { theme, toggleTheme, initTheme } from '@/composables/useTheme'
import { useDocsSearch } from '@/composables/docs/useDocsSearch'
import { useDocsDrawer, SIDEBAR_ID } from '@/composables/docs/useDocsDrawer'
import { useDocsToc } from '@/composables/docs/useDocsToc'
import { useDocsPagination } from '@/composables/docs/useDocsPagination'
import { decorateCodeBlocks } from '@/composables/docs/useDocsCode'
import { iconClass } from '@/utils/icons'

/**
 * Tool-agnostic documentation shell.
 *
 * Everything tool-specific comes in through `config` (see `@/config/docs`), so a
 * new tool gets the whole docs experience by describing itself in one object.
 * The shell itself only reads shared tokens and shared docs styles.
 */
const props = defineProps<{ config: DocsShellConfig }>()

const route = useRoute()
const router = useRouter()

initTheme()

const pages = flattenNav(props.config.nav)

/* ------------------------------------------------------------------ pieces */

const { searchInput, query, searchOpen, results, closeSearch, onSearchKeydown, openSearch } =
  useDocsSearch(pages)
const { navOpen, navToggleEl } = useDocsDrawer()
const { toc, activeHeading, collectHeadings, disconnect } = useDocsToc()
const { prevPage, nextPage, direction } = useDocsPagination(pages)

/* --------------------------------------------------------------- skeleton */

/**
 * `displayPath` is the page currently rendered; while it lags behind `route.path`
 * the skeleton is shown instead of the page. It is only advanced once the lazy
 * page chunk has arrived, so there is never a blank frame between the two.
 */
const displayPath = ref(route.path)
const transitionName = ref<'docs-forward' | 'docs-back'>('docs-forward')
let pendingTimer: number | undefined

// Search closes with the drawer on a route change.
watch(
  () => route.fullPath,
  () => closeSearch(),
)

/**
 * Scroll to an element id, tolerating the frames before the target exists: on a
 * client-side navigation the URL hash is known before the lazy page chunk has
 * rendered its headings. `scroll-margin-top` on headings keeps the sticky topbar clear.
 * Returns whether the jump happened.
 */
function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.slice(1))
  if (!id) return false

  let frames = 0
  const jump = () => {
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ block: 'start' })
      return
    }
    if (frames++ < 120) window.requestAnimationFrame(jump)
  }
  jump()
  return true
}

watch(
  () => route.path,
  (next, previous) => {
    transitionName.value = direction(previous, next)

    // The skeleton replaces the page, so the previous page's TOC must go with it.
    disconnect()
    toc.value = []
    activeHeading.value = ''

    window.clearTimeout(pendingTimer)
    pendingTimer = window.setTimeout(() => {
      const swap = () => {
        displayPath.value = next
        void nextTick(() => {
          collectHeadings()
          decorateCodeBlocks()
          // A hash in the URL wins over "back to the top": the routed page has just
          // rendered, so its headings (and ids) exist now even though they did not
          // when vue-router first resolved `scrollBehavior`.
          if (route.hash) scrollToHash(route.hash)
          else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
        })
      }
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

/* -------------------------------------------------------------- page chrome */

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

function goToSearchResult(name: string) {
  closeSearch()
  void router.push({ name })
}

onMounted(() => {
  void nextTick(() => {
    collectHeadings()
    decorateCodeBlocks()
    if (route.hash) scrollToHash(route.hash)
  })
})

onBeforeUnmount(() => {
  window.clearTimeout(pendingTimer)
})
</script>

<template>
  <div class="docs-root">
    <a class="docs-skip" href="#docs-content">Skip to content</a>

    <header class="docs-topbar">
      <button
        ref="navToggleEl"
        type="button"
        class="ke-icon-btn docs-nav-toggle"
        :aria-label="`Toggle ${config.brand.name} documentation navigation`"
        :aria-expanded="navOpen"
        :aria-controls="SIDEBAR_ID"
        @click="navOpen = !navOpen"
      >
        <i class="fa-solid fa-bars" aria-hidden="true"></i>
      </button>

      <RouterLink :to="{ name: config.brandRoute }" class="docs-brand">
        <span class="docs-brand-mark" :class="{ 'has-logo': config.brand.logo }">
          <img v-if="config.brand.logo" :src="config.brand.logo" alt="" />
          <i
            v-else
            :class="config.brand.iconClass ?? iconClass(config.brand.icon)"
            aria-hidden="true"
          ></i>
        </span>
        <span class="docs-brand-name">{{ config.brand.name }}</span>
        <small v-if="config.brand.badge">{{ config.brand.badge }}</small>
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
        class="ke-icon-btn docs-search-btn"
        aria-label="Search documentation"
        @click="openSearch()"
      >
        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
      </button>

      <RouterLink
        v-if="config.cta"
        :to="{ name: config.cta.name }"
        class="ke-btn ke-btn-sm ke-btn-primary docs-cta"
      >
        <i :class="iconClass(config.cta.icon)" aria-hidden="true"></i>
        <span>{{ config.cta.label }}</span>
      </RouterLink>

      <a
        v-if="config.source"
        class="ke-icon-btn docs-gh"
        :href="config.source.href"
        target="_blank"
        rel="noreferrer"
        :aria-label="config.source.ariaLabel"
        title="Source on GitHub"
      >
        <i class="fa-brands fa-github" aria-hidden="true"></i>
      </a>

      <button
        type="button"
        class="ke-icon-btn"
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

    <Transition name="ke-scrim">
      <div v-if="navOpen" class="ke-scrim docs-scrim" aria-hidden="true" @click="navOpen = false" />
    </Transition>

    <div class="docs-shell">
      <aside :id="SIDEBAR_ID" class="docs-sidebar" :class="{ 'is-open': navOpen }">
        <nav
          v-for="group in config.nav"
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
            <RouterLink :to="{ name: config.breadcrumb.name }">
              {{ config.breadcrumb.label }}
            </RouterLink>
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
            <button type="button" class="ke-btn ke-btn-sm docs-foot-btn" @click="copyPageLink">
              <i
                :class="copyLink === 'done' ? 'fa-solid fa-check' : 'fa-regular fa-link'"
                aria-hidden="true"
              ></i>
              {{ copyLink === 'done' ? 'Link copied' : 'Copy page link' }}
            </button>
            <a
              v-if="config.source"
              class="ke-btn ke-btn-sm docs-foot-btn"
              :href="config.source.href"
              target="_blank"
              rel="noreferrer"
            >
              <i class="fa-brands fa-github" aria-hidden="true"></i>
              {{ config.source.label }}
            </a>
            <span v-if="config.version" class="docs-foot-version">{{ config.version }}</span>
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
  background: var(--ke-color-accent);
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
  top: var(--ke-topbar-h);
  align-self: start;
  max-height: calc(100vh - var(--ke-topbar-h));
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
  color: var(--ke-color-muted);
  text-decoration: none;
  border-left: 2px solid transparent;
  border-radius: 0 6px 6px 0;
  transition:
    color 0.14s,
    border-color 0.14s,
    background 0.14s;
}

.docs-toc a:hover {
  color: var(--ke-color-ink);
  background: var(--ke-color-surface-2);
}

.docs-toc a.is-active {
  color: var(--ke-color-accent-ink);
  border-left-color: var(--ke-color-accent);
  background: var(--ke-color-accent-soft);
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
    grid-template-columns: var(--ke-sidebar-w) minmax(0, 1fr) 232px;
  }

  /* A page that opts out of the rail (the playground) takes the freed width. */
  .docs-shell:has([data-ke-wide]) {
    grid-template-columns: var(--ke-sidebar-w) minmax(0, 1fr);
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
