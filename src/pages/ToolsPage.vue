<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import SkeletonTools from '@/components/layout/SkeletonTools.vue'
import { iconClass } from '@/utils/icons'

interface Tool {
  name: string
  description: string
  icon: string
  /** Logo image under `public/`; replaces the icon tile when set. */
  logo?: string
  tags: string[]
  status: 'stable' | 'beta'
  route?: string
  href?: string
}

const tools: Tool[] = [
  {
    name: 'Visual Weaver',
    description:
      'Zero-dependency rich-text editor — full documentation, API reference and a live playground.',
    icon: 'wand-magic-sparkles',
    logo: '/visual-weaver-logo-256.png',
    tags: ['Documentation', 'Playground', 'API'],
    status: 'stable',
    route: 'vw-overview',
  },
  {
    name: 'Mekholi',
    description:
      'Bishnupriya Manipuri serif font, 18 static styles in TTF, WOFF and WOFF2 — docs, install guide, a live tester and licence notes.',
    icon: 'font',
    logo: '/mekholi-logo-256.png',
    tags: ['Documentation', 'Playground', 'Font'],
    status: 'beta',
    route: 'mk-overview',
  },
]

const ready = ref(false)

onMounted(() => {
  window.requestAnimationFrame(() => {
    ready.value = true
  })
})
</script>

<template>
  <Transition name="page" mode="out-in">
    <SkeletonTools v-if="!ready" />

    <section v-else class="tools">
      <header class="tools-head">
        <p class="tools-eyebrow">
          <i class="fa-solid fa-toolbox" aria-hidden="true"></i>
          Catalogue
        </p>
        <h1>Tools</h1>
        <p class="tools-lead">
          Documentation and utilities maintained by KEHEM IT. Every entry links straight to its
          reference, examples and — where the tool supports it — a live playground.
        </p>
      </header>

      <ul class="tool-list">
        <li v-for="tool in tools" :key="tool.name">
          <RouterLink v-if="tool.route" :to="{ name: tool.route }" class="tool-card">
            <span class="tool-icon" :class="{ 'has-logo': tool.logo }">
              <img v-if="tool.logo" :src="tool.logo" alt="" />
              <i v-else :class="iconClass(tool.icon)" aria-hidden="true"></i>
            </span>
            <span class="tool-body">
              <span class="tool-top">
                <strong>{{ tool.name }}</strong>
                <span class="tool-status" :class="`is-${tool.status}`">{{ tool.status }}</span>
              </span>
              <small>{{ tool.description }}</small>
              <span class="tool-tags">
                <span v-for="tag in tool.tags" :key="tag">{{ tag }}</span>
              </span>
            </span>
            <i class="fa-solid fa-arrow-right tool-go" aria-hidden="true"></i>
          </RouterLink>

          <a v-else :href="tool.href" class="tool-card" target="_blank" rel="noopener noreferrer">
            <span class="tool-icon" :class="{ 'has-logo': tool.logo }">
              <img v-if="tool.logo" :src="tool.logo" alt="" />
              <i v-else :class="iconClass(tool.icon)" aria-hidden="true"></i>
            </span>
            <span class="tool-body">
              <strong>{{ tool.name }}</strong>
              <small>{{ tool.description }}</small>
            </span>
            <i class="fa-solid fa-arrow-up-right-from-square tool-go" aria-hidden="true"></i>
          </a>
        </li>
      </ul>
    </section>
  </Transition>
</template>

<style scoped>
.tools {
  display: grid;
  gap: 0.2rem;
}

.tools-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin: 0 0 0.7rem;
  padding: 0.26rem 0.68rem;
  border: 1px solid var(--ke-color-line);
  border-radius: 999px;
  background: var(--ke-color-surface);
  font-size: 0.77rem;
  font-weight: 600;
  color: var(--ke-color-muted);
}

.tools-eyebrow i {
  font-size: 0.72rem;
  color: var(--ke-color-accent);
}

.tools-lead {
  max-width: 58ch;
  margin: 0.35rem 0 0;
  font-size: 0.95rem;
  line-height: 1.7;
}

.tool-list {
  list-style: none;
  display: grid;
  gap: 0.75rem;
  margin: 1.5rem 0 0;
  padding: 0;
}

.tool-card {
  display: flex;
  align-items: center;
  gap: 0.95rem;
  padding: 1rem 1.1rem;
  border: 1px solid var(--ke-color-line);
  border-radius: 0.9rem;
  background: var(--ke-color-surface);
  color: var(--ke-color-ink);
  text-decoration: none;
  transition:
    border-color 0.15s ease,
    transform 0.15s ease,
    box-shadow 0.15s ease;
}

.tool-card:hover {
  border-color: color-mix(in srgb, var(--ke-color-accent) 48%, transparent);
  transform: translateY(-2px);
  box-shadow: var(--ke-shadow-md);
}

.tool-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  flex: none;
  border-radius: 0.7rem;
  background: color-mix(in srgb, var(--ke-color-accent) 14%, transparent);
  color: var(--ke-color-accent);
  font-size: 0.95rem;
  overflow: hidden;
}

.tool-icon.has-logo {
  background: none;
}

.tool-icon img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.tool-body {
  display: grid;
  gap: 0.15rem;
  min-width: 0;
}

.tool-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
}

.tool-body strong {
  font-size: 0.98rem;
}

.tool-status {
  padding: 0.1rem 0.42rem;
  border-radius: 999px;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  background: color-mix(in srgb, var(--ke-color-ok) 16%, transparent);
  color: var(--ke-color-ok);
}

.tool-body small {
  display: block;
  font-size: 0.85rem;
  line-height: 1.55;
  color: var(--ke-color-muted);
}

.tool-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.35rem;
}

.tool-tags span {
  padding: 0.1rem 0.45rem;
  border: 1px solid var(--ke-color-line);
  border-radius: 999px;
  background: var(--ke-color-surface-2);
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--ke-color-muted);
}

.tool-go {
  margin-left: auto;
  font-size: 0.8rem;
  color: var(--ke-color-muted);
  transition:
    transform 0.15s ease,
    color 0.15s ease;
}

.tool-card:hover .tool-go {
  color: var(--ke-color-accent);
  transform: translateX(3px);
}

@media (max-width: 520px) {
  .tool-card {
    align-items: flex-start;
    padding: 0.9rem;
  }

  .tool-go {
    align-self: center;
  }
}
</style>
