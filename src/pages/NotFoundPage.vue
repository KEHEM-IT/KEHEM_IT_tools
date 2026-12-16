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
      <RouterLink class="nf-btn nf-btn-primary" :to="{ name: 'home' }">
        <i class="fa-solid fa-house" aria-hidden="true"></i>
        Go home
      </RouterLink>
      <RouterLink class="nf-btn" :to="{ name: 'tools' }">
        <i class="fa-solid fa-toolbox" aria-hidden="true"></i>
        Browse tools
      </RouterLink>
      <RouterLink class="nf-btn" :to="{ name: 'vw-overview' }">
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
  background: linear-gradient(140deg, #2563eb, #7c3aed);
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

.nf-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.58rem 0.95rem;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface);
  color: var(--color-text);
  font-size: 0.88rem;
  font-weight: 600;
  text-decoration: none;
  transition:
    color 0.15s ease,
    border-color 0.15s ease,
    transform 0.15s ease;
}

.nf-btn i {
  font-size: 0.8rem;
}

.nf-btn:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
  transform: translateY(-1px);
}

.nf-btn-primary {
  border-color: transparent;
  background: linear-gradient(140deg, #2563eb, #7c3aed);
  color: #fff;
}

.nf-btn-primary:hover {
  color: #fff;
  box-shadow: 0 6px 18px -6px rgb(37 99 235 / 55%);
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
