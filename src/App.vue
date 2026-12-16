<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import { theme, toggleTheme } from '@/composables/useTheme'
import { useDrawer } from '@/composables/useDrawer'

const route = useRoute()
const router = useRouter()

/**
 * Documentation routes render their own full-bleed shell. Any tool opts in by
 * marking its routes `meta: { docsShell: true }`.
 */
const isDocsShell = computed(() => route.matched.some((record) => record.meta.docsShell))

/* ------------------------------------------------------------- navigation */

/* Outside-click, Escape, scroll lock and close-on-navigate all come from the
   shared drawer composable, so the menu behaves exactly like a tool drawer. */
const { open: menuOpen, toggleEl: menuBtnEl, close: closeMenu } = useDrawer({ panelId: 'app-nav' })

/* ------------------------------------------------- loading / pending state */

const pending = ref(false)
let pendingTimer = 0
let pendingStarted = 0

const removeBefore = router.beforeEach((to, from) => {
  if (to.path === from.path) return
  pendingStarted = window.setTimeout(() => {
    pending.value = true
  }, 90)
})

const removeAfter = router.afterEach((_to, _from, failure) => {
  if (failure) return
  window.clearTimeout(pendingStarted)
  pending.value = false
})

onBeforeUnmount(() => {
  window.clearTimeout(pendingTimer)
  window.clearTimeout(pendingStarted)
  removeBefore()
  removeAfter()
})

/* ------------------------------------------------------------ theme button */

const themeLabel = computed(() =>
  theme.value === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
)
</script>

<template>
  <div class="app">
    <!-- Tool documentation shell -->
    <RouterView v-if="isDocsShell" />

    <!-- Marketing / tool shell -->
    <template v-else>
      <a class="skip-link" href="#main">Skip to content</a>

      <header class="app-header">
        <RouterLink :to="{ name: 'home' }" class="brand" aria-label="KEHEM IT Tools — home">
          <span class="brand-mark"
            ><i class="fa-solid fa-screwdriver-wrench" aria-hidden="true"></i
          ></span>
          <span class="brand-text">KEHEM IT <em>Tools</em></span>
        </RouterLink>

        <button
          ref="menuBtnEl"
          type="button"
          class="ke-icon-btn menu-btn"
          :aria-expanded="menuOpen"
          aria-controls="app-nav"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="menuOpen = !menuOpen"
        >
          <i :class="menuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'" aria-hidden="true"></i>
        </button>

        <nav id="app-nav" class="nav" :class="{ 'nav-open': menuOpen }" aria-label="Main">
          <RouterLink :to="{ name: 'home' }">
            <i class="fa-solid fa-house" aria-hidden="true"></i>
            Home
          </RouterLink>
          <RouterLink :to="{ name: 'tools' }">
            <i class="fa-solid fa-toolbox" aria-hidden="true"></i>
            Tools
          </RouterLink>
          <a href="https://github.com/KEHEM-IT" target="_blank" rel="noopener noreferrer">
            <i class="fa-brands fa-github" aria-hidden="true"></i>
            GitHub
          </a>
          <button
            type="button"
            class="ke-icon-btn theme-btn"
            :aria-label="themeLabel"
            :title="themeLabel"
            @click="toggleTheme"
          >
            <i
              :class="theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon'"
              aria-hidden="true"
            ></i>
          </button>
        </nav>
      </header>

      <div class="route-progress" :class="{ 'is-active': pending }" aria-hidden="true">
        <span />
      </div>

      <!-- Mobile-only scrim: dims <main> while the hamburger menu is open. -->
      <Transition name="ke-scrim">
        <div v-if="menuOpen" class="ke-scrim app-scrim" aria-hidden="true" @click="closeMenu()" />
      </Transition>

      <main id="main" class="app-main">
        <RouterView v-slot="{ Component, route: current }">
          <Transition name="page" mode="out-in">
            <component :is="Component" :key="current.name ? String(current.name) : current.path" />
          </Transition>
        </RouterView>
      </main>

      <footer class="app-footer">
        <span>© {{ new Date().getFullYear() }} KEHEM IT</span>
        <span class="dot" aria-hidden="true">·</span>
        <a href="https://kehem.com" target="_blank" rel="noopener noreferrer">kehem.com</a>
        <span class="dot" aria-hidden="true">·</span>
        <a
          href="https://github.com/KEHEM-IT/KEHEM_IT_tools"
          target="_blank"
          rel="noopener noreferrer"
        >
          Source
        </a>
      </footer>
    </template>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
}

.skip-link {
  position: absolute;
  top: -60px;
  left: 12px;
  z-index: 60;
  padding: 0.5rem 0.9rem;
  border-radius: 0 0 10px 10px;
  background: var(--ke-color-accent);
  color: #fff;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  transition: top 0.18s ease;
}

.skip-link:focus-visible {
  top: 0;
}

/* ------------------------------------------------------------------ header */

.app-header {
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.7rem 1.25rem;
  border-bottom: 1px solid var(--ke-color-line);
  background: color-mix(in srgb, var(--ke-color-surface) 88%, transparent);
  backdrop-filter: blur(10px);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin-right: auto;
  font-weight: 700;
  font-size: 1rem;
  letter-spacing: -0.01em;
  color: var(--ke-color-ink);
  text-decoration: none;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  flex: none;
  border-radius: 9px;
  background: var(--ke-gradient-accent);
  color: #fff;
  font-size: 0.8rem;
  box-shadow: var(--ke-shadow-sm);
}

.brand-text em {
  font-style: normal;
  font-weight: 500;
  color: var(--ke-color-muted);
}

/* --------------------------------------------------------------------- nav */

.nav {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.nav > a {
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;
  padding: 0.42rem 0.7rem;
  border-radius: 9px;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--ke-color-muted);
  text-decoration: none;
  transition:
    color 0.15s ease,
    background 0.15s ease;
}

.nav > a i {
  font-size: 0.8rem;
}

.nav > a:hover {
  color: var(--ke-color-ink);
  background: var(--ke-color-surface-2);
}

.nav > a.router-link-exact-active {
  color: var(--ke-color-accent);
  background: color-mix(in srgb, var(--ke-color-accent) 12%, transparent);
}

.theme-btn {
  margin-left: 0.25rem;
  background: var(--ke-color-surface-2);
  color: var(--ke-color-ink);
  transition:
    color 0.15s ease,
    border-color 0.15s ease,
    transform 0.15s ease;
}

.theme-btn:hover {
  transform: rotate(-12deg);
}

.menu-btn {
  display: none;
  background: var(--ke-color-surface-2);
  color: var(--ke-color-ink);
}

/* ------------------------------------------------------------ route progress */

.route-progress {
  position: relative;
  height: 2px;
  overflow: hidden;
  background: transparent;
}

.route-progress span {
  position: absolute;
  inset: 0 auto 0 0;
  width: 0;
  background: var(--ke-gradient-accent);
  opacity: 0;
  transition: opacity 0.15s ease;
}

.route-progress.is-active span {
  width: 40%;
  opacity: 1;
  animation: route-sweep 0.9s ease-in-out infinite;
}

@keyframes route-sweep {
  0% {
    transform: translateX(-100%);
  }

  100% {
    transform: translateX(250%);
  }
}

/* ------------------------------------------------------------------- main */

/* Mobile-only scrim over <main>. The element is rendered only while the menu is
   open, and the menu button / dropdown only exist below 720px, so this can never
   appear on desktop. Sits under the header (z-index 40) so the menu stays bright. */
.app-scrim {
  z-index: 30;
}

@media (min-width: 721px) {
  .app-scrim {
    display: none;
  }
}

.app-main {
  flex: 1;
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 2rem 1.25rem 3rem;
}

/* ------------------------------------------------------------------ footer */

.app-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1.25rem;
  border-top: 1px solid var(--ke-color-line);
  font-size: 0.82rem;
  color: var(--ke-color-muted);
}

.app-footer a {
  color: var(--ke-color-muted);
  text-decoration: none;
}

.app-footer a:hover {
  color: var(--ke-color-accent);
}

.app-footer .dot {
  opacity: 0.5;
}

/* --------------------------------------------------------------- responsive */

@media (max-width: 720px) {
  .app-header {
    padding: 0.6rem 0.9rem;
  }

  .menu-btn {
    display: grid;
  }

  .nav {
    position: absolute;
    top: 100%;
    right: 0.75rem;
    left: 0.75rem;
    flex-direction: column;
    align-items: stretch;
    gap: 0.2rem;
    padding: 0.6rem;
    border: 1px solid var(--ke-color-line);
    border-radius: 14px;
    background: var(--ke-color-surface);
    box-shadow: var(--ke-shadow-lg);
    transform-origin: top center;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-8px) scale(0.98);
    transition:
      opacity 0.18s ease,
      transform 0.18s ease,
      visibility 0.18s;
  }

  .nav-open {
    opacity: 1;
    visibility: visible;
    transform: translateY(0) scale(1);
  }

  .nav > a {
    padding: 0.6rem 0.75rem;
    font-size: 0.92rem;
  }

  .theme-btn {
    width: 100%;
    height: 38px;
    margin: 0.2rem 0 0;
  }

  .theme-btn:hover {
    transform: none;
  }

  .app-main {
    padding: 1.4rem 0.95rem 2.4rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .route-progress.is-active span {
    animation: none;
    width: 100%;
    opacity: 0.6;
  }
}
</style>
