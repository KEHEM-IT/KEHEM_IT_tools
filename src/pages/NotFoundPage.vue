<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="nf">
    <p class="nf-code">404</p>
    <h1>This page took a different route</h1>
    <p class="nf-lead">
      The address you opened does not exist on this site — it may have been renamed, or the link was
      mistyped.
    </p>
    <div class="nf-actions">
      <RouterLink class="ke-btn ke-btn-primary nf-btn" :to="{ name: 'home' }">
        <i class="fa-solid fa-house" aria-hidden="true"></i>
        Go home
      </RouterLink>
      <RouterLink class="ke-btn nf-btn" :to="{ name: 'tools' }">
        <i class="fa-solid fa-toolbox" aria-hidden="true"></i>
        Browse tools
      </RouterLink>
      <RouterLink class="ke-btn nf-btn" :to="{ name: 'vw-overview' }">
        <i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i>
        Visual Weaver docs
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.nf {
  display: grid;
  justify-items: center;
  gap: 0.35rem;
  padding: 3.5rem 1rem 4rem;
  text-align: center;
}

.nf-code {
  margin: 0;
  font-size: clamp(3.2rem, 12vw, 5.5rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  background: var(--ke-gradient-accent);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.nf h1 {
  margin: 0.4rem 0 0;
  font-size: clamp(1.25rem, 3.6vw, 1.75rem);
}

.nf-lead {
  max-width: 46ch;
  margin: 0.5rem 0 1.5rem;
  font-size: 0.95rem;
  line-height: 1.65;
}

.nf-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.55rem;
}

@media (max-width: 480px) {
  .nf-actions {
    flex-direction: column;
    width: 100%;
  }

  .nf-btn {
    justify-content: center;
  }
}
</style>
