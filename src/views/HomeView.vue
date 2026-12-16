<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section>
    <h1>KEHEM IT Tools</h1>
    <p>
      Internal web tools and their documentation. Vue 3 + TypeScript + Vue Router, deployed at
      <code>tools.kehem.com</code>.
    </p>

    <RouterLink class="cta" :to="{ name: 'vw-overview' }">
      <i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i>
      Visual Weaver documentation
    </RouterLink>

    <RouterLink class="cta cta-quiet" :to="{ name: 'tools' }">All tools →</RouterLink>
  </section>
</template>

<style scoped>
.cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0.5rem 0.75rem 0;
  padding: 0.65rem 1.05rem;
  border-radius: 0.5rem;
  background: var(--color-accent);
  color: #fff;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
}

.cta-quiet {
  background: transparent;
  color: var(--color-accent);
  border: 1px solid var(--color-border);
}
</style>
