<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import SkeletonHome from '@/components/layout/SkeletonHome.vue'

/**
 * The home view renders a skeleton for the first frame after navigation, then swaps in
 * the real content. It mirrors the router-level chunk loading so there is never a blank
 * screen, even on a slow connection.
 */
const ready = ref(false)

onMounted(() => {
  window.requestAnimationFrame(() => {
    ready.value = true
  })
})

const features = [
  {
    icon: 'wand-magic-sparkles',
    logo: '/visual-weaver-logo-256.png',
    title: 'Visual Weaver',
    body: 'A zero-dependency rich-text editor maintained by KEHEM IT — full docs and a live playground.',
  },
  {
    icon: 'font',
    logo: '/mekholi-logo-256.png',
    title: 'Mekholi font',
    body: 'The first Bishnupriya Manipuri serif in Bengali script: 18 styles, free under SIL OFL 1.1.',
  },
  {
    icon: 'book',
    title: 'Documented in depth',
    body: 'Every option, method, event and integration is written down, with runnable examples.',
  },
  {
    icon: 'bolt',
    title: 'Fast by default',
    body: 'Vue 3 + TypeScript + Vue Router, code-split per page and deployed on Vercel edge.',
  },
]
</script>

<template>
  <Transition name="page" mode="out-in">
    <SkeletonHome v-if="!ready" />

    <section v-else class="home">
      <div class="home-hero">
        <div class="home-copy">
          <p class="home-eyebrow">
            <i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i>
            Built and maintained by KEHEM IT
          </p>
          <h1>
            Web tools and the
            <span class="home-grad">docs that go with them</span>
          </h1>
          <p class="home-lead">
            Internal utilities, editors and integrations, published with complete reference
            documentation. Start with Visual Weaver, the rich-text editor, or Mekholi, the
            Bishnupriya Manipuri font. Browse the full catalogue for everything else.
          </p>
          <div class="home-actions">
            <RouterLink class="ke-btn ke-btn-primary home-btn" :to="{ name: 'vw-overview' }">
              <i class="fa-solid fa-book" aria-hidden="true"></i>
              Visual Weaver docs
            </RouterLink>
            <RouterLink class="ke-btn home-btn" :to="{ name: 'mk-overview' }">
              <i class="fa-solid fa-font" aria-hidden="true"></i>
              Mekholi font
            </RouterLink>
            <RouterLink class="ke-btn ke-btn-quiet home-btn" :to="{ name: 'tools' }">
              All tools
              <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </RouterLink>
          </div>
          <dl class="home-stats">
            <div>
              <dt>28</dt>
              <dd>documentation pages</dd>
            </div>
            <div>
              <dt>v1.3.3</dt>
              <dd>Visual Weaver release</dd>
            </div>
            <div>
              <dt>0</dt>
              <dd>runtime dependencies</dd>
            </div>
          </dl>
        </div>

        <div class="home-art" aria-hidden="true">
          <div class="home-art-card">
            <div class="home-art-bar">
              <span class="dot r" /><span class="dot y" /><span class="dot g" />
              <img class="home-art-logo" src="/visual-weaver-logo-256.png" alt="" />
              <span class="home-art-title">Visual Weaver</span>
            </div>
            <div class="home-art-tools">
              <i class="fa-solid fa-bold" />
              <i class="fa-solid fa-italic" />
              <i class="fa-solid fa-underline" />
              <i class="fa-solid fa-list-ul" />
              <i class="fa-solid fa-quote-left" />
              <i class="fa-solid fa-link" />
              <i class="fa-solid fa-image" />
              <i class="fa-solid fa-square-root-variable" />
              <i class="fa-solid fa-code" />
            </div>
            <div class="home-art-body">
              <div class="skeline w80 strong" />
              <div class="skeline w100" />
              <div class="skeline w95" />
              <div class="skeline w60" />
              <div class="home-art-float">
                <i class="fa-solid fa-bold" /><i class="fa-solid fa-italic" /><i
                  class="fa-solid fa-link"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="home-features">
        <article v-for="feature in features" :key="feature.title" class="home-feature">
          <span class="home-feature-icon" :class="{ 'has-logo': feature.logo }">
            <img v-if="feature.logo" :src="feature.logo" alt="" />
            <i v-else :class="`fa-solid fa-${feature.icon}`" aria-hidden="true"></i>
          </span>
          <h2>{{ feature.title }}</h2>
          <p>{{ feature.body }}</p>
        </article>
      </div>
    </section>
  </Transition>
</template>

<style scoped>
.home {
  display: grid;
  gap: 2.4rem;
}

.home-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: 2rem;
  align-items: center;
}

.home-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin: 0 0 0.85rem;
  padding: 0.28rem 0.7rem;
  border: 1px solid var(--ke-color-line);
  border-radius: 999px;
  background: var(--ke-color-surface);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--ke-color-muted);
}

.home-eyebrow i {
  font-size: 0.72rem;
  color: var(--ke-color-accent-2);
}

.home-copy h1 {
  margin: 0 0 0.75rem;
  font-size: clamp(1.85rem, 5vw, 2.7rem);
  line-height: 1.08;
  letter-spacing: -0.028em;
}

.home-grad {
  display: block;
  background: var(--ke-gradient-text);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.home-lead {
  max-width: 52ch;
  margin: 0 0 1.4rem;
  font-size: 1rem;
  line-height: 1.7;
}

.home-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.home-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 1.6rem;
  margin: 1.7rem 0 0;
}

.home-stats div {
  display: grid;
  gap: 0.1rem;
}

.home-stats dt {
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.home-stats dd {
  margin: 0;
  font-size: 0.78rem;
  color: var(--ke-color-muted);
}

/* ------------------------------------------------------------------- art */

.home-art-card {
  border: 1px solid var(--ke-color-line);
  border-radius: 16px;
  background: var(--ke-color-surface);
  box-shadow: var(--ke-shadow-lg);
  overflow: hidden;
  transform: rotate(-1.2deg);
}

.home-art-bar {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.6rem 0.75rem;
  border-bottom: 1px solid var(--ke-color-line);
  background: var(--ke-color-surface-2);
}

.dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.dot.r {
  background: var(--ke-color-danger);
}
.dot.y {
  background: var(--ke-color-warn);
}
.dot.g {
  background: var(--ke-color-ok);
}

.home-art-logo {
  width: 16px;
  height: 16px;
  margin-left: 0.4rem;
  border-radius: 4px;
  object-fit: contain;
}

.home-art-title {
  margin-left: 0.25rem;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--ke-color-muted);
}

.home-art-tools {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  padding: 0.55rem 0.7rem;
  border-bottom: 1px solid var(--ke-color-line);
  color: var(--ke-color-muted);
  font-size: 0.72rem;
}

.home-art-tools i {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background: var(--ke-color-surface-2);
}

.home-art-body {
  position: relative;
  display: grid;
  gap: 0.55rem;
  padding: 0.9rem 0.85rem 1.15rem;
}

.skeline {
  height: 9px;
  border-radius: 999px;
  background: var(--ke-color-surface-2);
}

.skeline.strong {
  height: 14px;
  background: color-mix(in srgb, var(--ke-color-accent) 26%, var(--ke-color-surface-2));
}

.skeline.w100 {
  width: 100%;
}
.skeline.w95 {
  width: 95%;
}
.skeline.w80 {
  width: 80%;
}
.skeline.w60 {
  width: 60%;
}

.home-art-float {
  position: absolute;
  right: 0.8rem;
  bottom: -14px;
  display: flex;
  gap: 0.25rem;
  padding: 0.3rem;
  border: 1px solid var(--ke-color-line);
  border-radius: 9px;
  background: var(--ke-color-surface);
  box-shadow: var(--ke-shadow-md);
  color: var(--ke-color-accent);
  font-size: 0.66rem;
}

/* -------------------------------------------------------------- features */

.home-features {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.9rem;
}

.home-feature {
  padding: 1.15rem;
  border: 1px solid var(--ke-color-line);
  border-radius: 14px;
  background: var(--ke-color-surface);
  transition:
    border-color 0.15s ease,
    transform 0.15s ease,
    box-shadow 0.15s ease;
}

.home-feature:hover {
  border-color: color-mix(in srgb, var(--ke-color-accent) 45%, transparent);
  transform: translateY(-2px);
  box-shadow: var(--ke-shadow-md);
}

.home-feature-icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  margin-bottom: 0.75rem;
  border-radius: 10px;
  background: color-mix(in srgb, var(--ke-color-accent) 14%, transparent);
  color: var(--ke-color-accent);
  font-size: 0.86rem;
  overflow: hidden;
}

.home-feature-icon.has-logo {
  background: none;
  border-radius: 0;
}

.home-feature-icon img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.home-feature h2 {
  margin: 0 0 0.35rem;
  font-size: 0.98rem;
}

.home-feature p {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.65;
}

/* ------------------------------------------------------------ responsive */

@media (max-width: 900px) {
  .home-hero {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.6rem;
  }

  .home-art {
    order: -1;
    max-width: 520px;
  }

  .home-art-card {
    transform: none;
  }

  .home-features {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .home {
    gap: 1.9rem;
  }

  .home-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .home-btn {
    justify-content: center;
  }

  .home-stats {
    gap: 1.1rem;
  }

  .home-features {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
