<script setup lang="ts">
interface Tool {
  name: string
  description: string
  icon: string
  route?: string
  href?: string
}

const tools: Tool[] = [
  {
    name: 'Visual Weaver',
    description: 'Zero-dependency rich-text editor — full documentation, API reference and live playground.',
    icon: 'wand-magic-sparkles',
    route: 'vw-overview',
  },
]
</script>

<template>
  <section>
    <h1>Tools</h1>
    <p>Documentation and utilities maintained by KEHEM IT.</p>

    <ul class="tool-list">
      <li v-for="tool in tools" :key="tool.name">
        <RouterLink v-if="tool.route" :to="{ name: tool.route }" class="tool-card">
          <span class="tool-icon"><i :class="`fa-solid fa-${tool.icon}`" aria-hidden="true"></i></span>
          <span>
            <strong>{{ tool.name }}</strong>
            <small>{{ tool.description }}</small>
          </span>
          <i class="fa-solid fa-arrow-right tool-go" aria-hidden="true"></i>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.tool-list {
  list-style: none;
  margin: 1.5rem 0 0;
  padding: 0;
  display: grid;
  gap: 0.75rem;
}

.tool-card {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 1rem 1.1rem;
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  background: var(--color-surface);
  color: var(--color-text);
  text-decoration: none;
  transition: border-color 0.15s, transform 0.15s;
}

.tool-card:hover {
  border-color: var(--color-accent);
  transform: translateY(-1px);
}

.tool-icon {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  flex: none;
  border-radius: 0.6rem;
  background: color-mix(in srgb, var(--color-accent) 14%, transparent);
  color: var(--color-accent);
}

.tool-card strong {
  display: block;
  font-size: 0.98rem;
}

.tool-card small {
  display: block;
  margin-top: 0.15rem;
  color: var(--color-muted);
  font-size: 0.85rem;
}

.tool-go {
  margin-left: auto;
  color: var(--color-muted);
  font-size: 0.8rem;
}
</style>
