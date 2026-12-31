<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'
import SkeletonHome from '@/components/layout/SkeletonHome.vue'
import '@/styles/mekholi/fonts.css'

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

interface Slide {
  key: 'vw' | 'mk'
  icon: string
  tabLabel: string
  eyebrow: string
  title: string
  accent: string
  lead: string
  primary: { label: string; icon: string; to: RouteLocationRaw }
  secondary: { label: string; icon: string; to: RouteLocationRaw }
  stats: { value: string; label: string }[]
}

const slides: Slide[] = [
  {
    key: 'vw',
    icon: 'wand-magic-sparkles',
    tabLabel: 'Visual Weaver',
    eyebrow: 'Visual Weaver · v1.3.3',
    title: 'A rich-text editor',
    accent: 'with zero dependencies',
    lead: 'A WYSIWYG editor for the web, with math, media and framework integrations. Full docs and a live playground come with it.',
    primary: { label: 'Visual Weaver docs', icon: 'book', to: { name: 'vw-overview' } },
    secondary: { label: 'Open the playground', icon: 'flask-vial', to: { name: 'vw-playground' } },
    stats: [
      { value: '18', label: 'documentation pages' },
      { value: 'v1.3.3', label: 'current release' },
      { value: '0', label: 'runtime dependencies' },
    ],
  },
  {
    key: 'mk',
    icon: 'font',
    tabLabel: 'Mekholi font',
    eyebrow: 'Mekholi font · v1.0 experimental',
    title: 'A serif for Bishnupriya Manipuri',
    accent: 'set in Bengali script',
    lead: 'Eighteen static styles in TTF, WOFF and WOFF2, under SIL OFL 1.1. Install it, self-host it, and test your own text.',
    primary: { label: 'Mekholi docs', icon: 'book', to: { name: 'mk-overview' } },
    secondary: { label: 'Try the playground', icon: 'flask-vial', to: { name: 'mk-playground' } },
    stats: [
      { value: '18', label: 'styles' },
      { value: '10', label: 'documentation pages' },
      { value: 'OFL 1.1', label: 'open license' },
    ],
  },
]

/* ----------------------------------------------------------- carousel */

const DURATION = 7000
const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const active = ref(0)
/** The visitor's play/pause choice. Hover and focus pause on top of it. */
const playing = ref(!prefersReducedMotion)
const hovering = ref(false)
const focused = ref(false)
const paused = computed(() => !playing.value || hovering.value || focused.value)

let timer: number | undefined
let remaining = DURATION
let startedAt = 0

function clearTimer() {
  if (timer !== undefined) {
    window.clearTimeout(timer)
    timer = undefined
  }
}

function schedule() {
  clearTimer()
  if (paused.value) return
  startedAt = Date.now()
  timer = window.setTimeout(() => {
    timer = undefined
    go(1)
  }, remaining)
}

/** Stops the timer but keeps the time left, so resuming does not restart the slide. */
function halt() {
  if (timer === undefined) return
  remaining = Math.max(0, remaining - (Date.now() - startedAt))
  clearTimer()
}

function go(step: number) {
  active.value = (active.value + step + slides.length) % slides.length
}

function select(index: number) {
  active.value = index
}

function onFocusOut(event: FocusEvent) {
  const next = event.relatedTarget as Node | null
  if (!(event.currentTarget as HTMLElement).contains(next)) focused.value = false
}

watch(active, () => {
  remaining = DURATION
  schedule()
})

watch(paused, (isPaused) => {
  if (isPaused) halt()
  else schedule()
})

onMounted(schedule)
onBeforeUnmount(clearTimer)

/* ----------------------------------------------------------- features */

interface Feature {
  key: string
  title: string
  body: string
  cta: string
  to: RouteLocationRaw
  icon: string
  logo?: string
}

const features: Feature[] = [
  {
    key: 'vw',
    icon: 'wand-magic-sparkles',
    logo: '/visual-weaver-logo-256.png',
    title: 'Visual Weaver',
    body: 'A zero-dependency rich-text editor maintained by KEHEM IT, with full docs and a live playground.',
    cta: 'Read the docs',
    to: { name: 'vw-overview' },
  },
  {
    key: 'mk',
    icon: 'font',
    logo: '/mekholi-logo-256.png',
    title: 'Mekholi font',
    body: 'The Bishnupriya Manipuri serif in Bengali script: 18 styles, free under SIL OFL 1.1.',
    cta: 'Explore the font',
    to: { name: 'mk-overview' },
  },
  {
    key: 'docs',
    icon: 'book',
    title: 'Documented in depth',
    body: 'Every option, method, event and integration is written down, with runnable examples.',
    cta: 'Browse the API',
    to: { name: 'vw-api' },
  },
  {
    key: 'fast',
    icon: 'bolt',
    title: 'Fast by default',
    body: 'Vue 3 + TypeScript + Vue Router, code-split per page and deployed on Vercel edge.',
    cta: 'See the setup',
    to: { name: 'vw-install' },
  },
]
</script>

<template>
  <Transition name="page" mode="out-in">
    <SkeletonHome v-if="!ready" />

    <section v-else class="home">
      <h1 class="home-sr">KEHEM IT Tools: web tools and the docs that go with them</h1>

      <div
        class="home-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured tools"
        @keydown.left.prevent="go(-1)"
        @keydown.right.prevent="go(1)"
        @mouseenter="hovering = true"
        @mouseleave="hovering = false"
        @focusin="focused = true"
        @focusout="onFocusOut"
      >
        <div class="home-slides">
          <div
            v-for="(slide, index) in slides"
            :key="slide.key"
            class="home-slide"
            :class="{ 'is-active': index === active }"
            role="group"
            aria-roledescription="slide"
            :aria-label="`${index + 1} of ${slides.length}: ${slide.tabLabel}`"
            :aria-hidden="index !== active"
          >
            <div class="home-hero">
              <div class="home-copy">
                <p class="home-eyebrow">
                  <i :class="`fa-solid fa-${slide.icon}`" aria-hidden="true"></i>
                  {{ slide.eyebrow }}
                </p>
                <h2 class="home-slide-title">
                  {{ slide.title }}
                  <span class="home-grad">{{ slide.accent }}</span>
                </h2>
                <p class="home-lead">{{ slide.lead }}</p>
                <div class="home-actions">
                  <RouterLink class="ke-btn ke-btn-primary home-btn" :to="slide.primary.to">
                    <i :class="`fa-solid fa-${slide.primary.icon}`" aria-hidden="true"></i>
                    {{ slide.primary.label }}
                  </RouterLink>
                  <RouterLink class="ke-btn home-btn" :to="slide.secondary.to">
                    <i :class="`fa-solid fa-${slide.secondary.icon}`" aria-hidden="true"></i>
                    {{ slide.secondary.label }}
                  </RouterLink>
                </div>
                <dl class="home-stats">
                  <div v-for="stat in slide.stats" :key="stat.label">
                    <dt>{{ stat.value }}</dt>
                    <dd>{{ stat.label }}</dd>
                  </div>
                </dl>
              </div>

              <div class="home-art" aria-hidden="true">
                <div v-if="slide.key === 'vw'" class="home-art-card">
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

                <div v-else class="home-art-card home-art-mk" lang="bpy">
                  <div class="home-art-bar">
                    <span class="dot r" /><span class="dot y" /><span class="dot g" />
                    <img class="home-art-logo" src="/mekholi-logo-256.png" alt="" />
                    <span class="home-art-title">Mekholi</span>
                  </div>
                  <p class="home-mk-glyph">মেখলি</p>
                  <div class="home-mk-weights">
                    <span class="w-100">Thin</span>
                    <span class="w-400">Regular</span>
                    <span class="w-700">Bold</span>
                    <span class="w-900">Black</span>
                  </div>
                  <p class="home-mk-line">অ আ ক খ র ৱ ৰ ক্ষ জ্ঞ</p>
                  <p class="home-mk-digits">১ ২ ৩ ৪ ৫ ৬ ৭ ৮ ৯ ০</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="home-carousel-bar">
          <div class="home-tabs">
            <button
              v-for="(slide, index) in slides"
              :key="slide.key"
              type="button"
              class="home-tab"
              :class="{ 'is-active': index === active }"
              :aria-label="`Show ${slide.tabLabel}`"
              :aria-current="index === active ? 'true' : undefined"
              @click="select(index)"
            >
              <i :class="`fa-solid fa-${slide.icon}`" aria-hidden="true"></i>
              <span>{{ slide.tabLabel }}</span>
              <span
                v-if="index === active"
                :key="`fill-${active}`"
                class="home-tab-fill"
                :class="{ 'is-paused': paused }"
                :style="{ animationDuration: `${DURATION}ms` }"
                aria-hidden="true"
              ></span>
            </button>
          </div>

          <div class="home-carousel-controls">
            <button type="button" class="home-ctl" aria-label="Previous tool" @click="go(-1)">
              <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
            </button>
            <button type="button" class="home-ctl" aria-label="Next tool" @click="go(1)">
              <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
            </button>
            <button
              type="button"
              class="home-ctl home-ctl-toggle"
              :aria-pressed="playing"
              :aria-label="playing ? 'Pause automatic slides' : 'Play automatic slides'"
              @click="playing = !playing"
            >
              <i :class="playing ? 'fa-solid fa-pause' : 'fa-solid fa-play'" aria-hidden="true"></i>
              <span>{{ playing ? 'Auto' : 'Paused' }}</span>
            </button>
          </div>
        </div>
      </div>

      <p class="home-section-label">Explore</p>
      <div class="home-features">
        <RouterLink
          v-for="feature in features"
          :key="feature.key"
          class="home-feature"
          :to="feature.to"
        >
          <span class="home-feature-icon" :class="{ 'has-logo': feature.logo }">
            <img v-if="feature.logo" :src="feature.logo" alt="" />
            <i v-else :class="`fa-solid fa-${feature.icon}`" aria-hidden="true"></i>
          </span>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.body }}</p>
          <span class="home-feature-cta">
            {{ feature.cta }}
            <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </span>
        </RouterLink>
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
