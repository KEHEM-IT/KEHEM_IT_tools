<script setup lang="ts">
import { provideVisualWeaverPlayground } from '@/composables/visual_weaver/useVisualWeaverPlayground'
import 'visual-weaver/style.css'
import 'katex/dist/katex.min.css'
import '@/styles/visual_weaver/playground.css'

/**
 * The live editor: stage, footer and HTML output, with all the wiring behind them.
 *
 * Two pages render it —
 *   - `Overview.vue` (solo): the stage on its own, so the docs start with a working editor.
 *   - `Playground.vue` (full): the same stage plus `PlaygroundPanel` in the `panel` slot.
 *
 * The composable runs here once and is provided to the subtree, so a panel rendered in
 * the slot drives the same instance. `wide` gives the section `data-ke-wide`, which drops
 * the "On this page" rail for as long as it is on screen (see docs.css / playground.css).
 */
defineProps<{
  /** Let the section use the full content width by dropping the "On this page" rail. */
  wide?: boolean
}>()

defineSlots<{ panel?: () => unknown }>()

const pg = provideVisualWeaverPlayground()
const { mountEl, variant, html, outputTab, copied, modeLabel, noToolbars, resolvedTheme, stats } =
  pg
const { reset, clearAll, focus, copyHtml, optionsSnippet } = pg
</script>

<template>
  <section class="pg-section" :data-ke-wide="wide ? '' : undefined">
    <div class="pg" :class="{ 'is-solo': !$slots.panel }">
      <div class="pg-stage">
        <div class="pg-stage-head">
          <span class="pg-dot" />
          Live editor
          <span class="pg-stage-meta">
            <span class="pg-chip"
              ><i class="fa-solid fa-layer-group" aria-hidden="true"></i
              >{{ variant === 'lite' ? 'Lite preset' : 'Full' }}</span
            >
            <span class="pg-chip"
              ><i class="fa-solid fa-circle-half-stroke" aria-hidden="true"></i
              >{{ resolvedTheme }}</span
            >
            <span v-if="!noToolbars" class="pg-chip"
              ><i class="fa-solid fa-bars" aria-hidden="true"></i>{{ modeLabel }}</span
            >
            <span class="pg-chip"
              ><i class="fa-solid fa-font" aria-hidden="true"></i>{{ stats.words }} words</span
            >
          </span>
        </div>

        <div ref="mountEl" class="pg-mount" data-ke-island />

        <div class="pg-stage-foot">
          <button type="button" class="ke-btn ke-btn-sm" @click="reset">
            <i class="fa-solid fa-rotate-left" aria-hidden="true"></i>
            Reset content
          </button>
          <button type="button" class="ke-btn ke-btn-sm" @click="clearAll">
            <i class="fa-solid fa-eraser" aria-hidden="true"></i>
            Empty it
          </button>
          <button type="button" class="ke-btn ke-btn-sm" @click="focus">
            <i class="fa-solid fa-arrow-pointer" aria-hidden="true"></i>
            Focus
          </button>
        </div>
      </div>

      <slot name="panel" />
    </div>

    <div class="pg-output" data-ke-toc-skip data-ke-code-skip>
      <div class="pg-output-head">
        <div class="pg-tabs" role="tablist" aria-label="Playground output">
          <button
            type="button"
            role="tab"
            :aria-selected="outputTab === 'html'"
            @click="outputTab = 'html'"
          >
            <i class="fa-solid fa-code" aria-hidden="true"></i>
            HTML
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="outputTab === 'preview'"
            @click="outputTab = 'preview'"
          >
            <i class="fa-solid fa-eye" aria-hidden="true"></i>
            Preview
          </button>
          <button
            v-if="$slots.panel"
            type="button"
            role="tab"
            :aria-selected="outputTab === 'options'"
            @click="outputTab = 'options'"
          >
            <i class="fa-solid fa-sliders" aria-hidden="true"></i>
            Options
          </button>
        </div>
        <button type="button" class="ke-btn ke-btn-sm pg-copy" @click="copyHtml">
          <i :class="copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'" aria-hidden="true"></i>
          {{ copied ? 'Copied' : 'Copy' }}
        </button>
      </div>

      <pre v-if="outputTab === 'html'"><code>{{ html }}</code></pre>
      <div v-else-if="outputTab === 'preview'" class="pg-preview" v-html="html" />
      <pre v-else><code>{{ optionsSnippet }}</code></pre>
    </div>
  </section>
</template>
