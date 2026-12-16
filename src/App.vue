<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()

/** Visual Weaver documentation pages use their own full-bleed shell. */
const isDocs = computed(() => String(route.name ?? '').startsWith('vw-'))
</script>

<template>
  <div class="app">
    <RouterView v-if="isDocs" />

    <template v-else>
      <header class="app-header">
        <RouterLink :to="{ name: 'home' }" class="brand">
          <i class="fa-solid fa-screwdriver-wrench" aria-hidden="true"></i>
          KEHEM IT Tools
        </RouterLink>
        <nav class="nav">
          <RouterLink :to="{ name: 'home' }">Home</RouterLink>
          <RouterLink :to="{ name: 'tools' }">Tools</RouterLink>
        </nav>
      </header>

      <main class="app-main">
        <RouterView v-slot="{ Component, route: current }">
          <Transition name="fade" mode="out-in">
            <component :is="Component" :key="current.path" />
          </Transition>
        </RouterView>
      </main>
    </template>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--color-text);
  text-decoration: none;
}

.brand i {
  color: var(--color-accent);
  font-size: 0.9rem;
}

.nav {
  display: flex;
  gap: 1rem;
}

.nav a {
  color: var(--color-muted);
  text-decoration: none;
  font-size: 0.95rem;
}

.nav a:hover,
.nav a.router-link-active {
  color: var(--color-accent);
}

.app-main {
  flex: 1;
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
