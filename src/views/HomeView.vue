<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section>
    <h1>KEHEM IT Tools</h1>
    <p>Vue 3 + TypeScript + Vue Router starter. Add your tools under <code>src/views</code> and register them in <code>src/router/index.ts</code>.</p>
    <RouterLink class="cta" :to="{ name: 'tools' }">Browse tools →</RouterLink>
  </section>
</template>

<style scoped>
.cta {
  display: inline-block;
  padding: 0.6rem 1rem;
  border-radius: 0.5rem;
  background: var(--color-accent);
  color: #fff;
  text-decoration: none;
  font-weight: 600;
}
</style>
