<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import { theme, toggleTheme } from '@/composables/useTheme'

const route = useRoute()
const router = useRouter()

/** Visual Weaver documentation pages use their own full-bleed shell. */
const isDocs = computed(() => String(route.name ?? '').startsWith('vw-'))

/* ------------------------------------------------------------- navigation */

const menuOpen = ref(false)
const menuBtnEl = ref<HTMLElement | null>(null)

router.afterEach(() => {
  menuOpen.value = false
})

/** Keep the page from scrolling behind the open menu on phones. */
watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

/**
 * Close the menu when the pointer goes down anywhere outside it: the content,
 * the footer, the header around the button. The button keeps its own click so
 * one tap flips the menu instead of closing and reopening it.
 */
function onPointerDown(event: PointerEvent) {
  if (!menuOpen.value) return
  const target = event.target as Node | null
  if (!target) return
  if (menuBtnEl.value?.contains(target)) return
  if (document.getElementById('app-nav')?.contains(target)) return
  menuOpen.value = false
}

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

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape' && menuOpen.value) menuOpen.value = false
}

onMounted(() => {
  // Close the mobile menu on Escape, wherever focus happens to be.
  window.addEventListener('keydown', onKey)
  document.addEventListener('pointerdown', onPointerDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.removeEventListener('pointerdown', onPointerDown)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="app">
    <!-- Documentation shell -->
    <RouterView v-if="isDocs" />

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
          class="menu-btn"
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
            class="theme-btn"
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
      <Transition name="app-scrim">
        <div v-if="menuOpen" class="app-scrim" aria-hidden="true" @click="menuOpen = false" />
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
  background: var(--color-accent);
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
  border-bottom: 1px solid var(--color-border);
  background: color-mix(in srgb, var(--color-surface) 88%, transparent);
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
  color: var(--color-text);
  text-decoration: none;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  flex: none;
  border-radius: 9px;
  background: linear-gradient(140deg, #2563eb, #7c3aed);
  color: #fff;
  font-size: 0.8rem;
  box-shadow: 0 2px 10px rgb(37 99 235 / 30%);
}

.brand-text em {
  font-style: normal;
  font-weight: 500;
  color: var(--color-muted);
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
  color: var(--color-muted);
  text-decoration: none;
  transition:
    color 0.15s ease,
    background 0.15s ease;
}

.nav > a i {
  font-size: 0.8rem;
}

.nav > a:hover {
  color: var(--color-text);
  background: var(--color-surface-2);
}

.nav > a.router-link-exact-active {
  color: var(--color-accent);
  background: color-mix(in srgb, var(--color-accent) 12%, transparent);
}

.theme-btn {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  margin-left: 0.25rem;
  border: 1px solid var(--color-border);
  border-radius: 9px;
  background: var(--color-surface-2);
  color: var(--color-text);
  transition:
    color 0.15s ease,
    border-color 0.15s ease,
    transform 0.15s ease;
}

.theme-btn:hover {
  border-color: color-mix(in srgb, var(--color-accent) 45%, transparent);
  color: var(--color-accent);
  transform: rotate(-12deg);
}

.menu-btn {
  display: none;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--color-border);
  border-radius: 9px;
  background: var(--color-surface-2);
  color: var(--color-text);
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
  background: linear-gradient(90deg, #2563eb, #7c3aed);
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
  position: fixed;
  inset: 0;
  z-index: 30;
  background: rgb(2 6 23 / 55%);
  backdrop-filter: blur(2px);
  animation: app-scrim-in 0.18s ease;
}

html[data-theme='dark'] .app-scrim {
  background: rgb(0 0 0 / 62%);
}

@keyframes app-scrim-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.app-scrim-leave-active {
  transition: opacity 0.16s ease;
}

.app-scrim-leave-to {
  opacity: 0;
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
  border-top: 1px solid var(--color-border);
  font-size: 0.82rem;
  color: var(--color-muted);
}

.app-footer a {
  color: var(--color-muted);
  text-decoration: none;
}

.app-footer a:hover {
  color: var(--color-accent);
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
    border: 1px solid var(--color-border);
    border-radius: 14px;
    background: var(--color-surface);
    box-shadow: 0 18px 40px -20px rgb(15 23 42 / 45%);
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
