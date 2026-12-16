<script setup lang="ts">
import { useVisualWeaverPlayground } from '@/composables/visual_weaver/useVisualWeaverPlayground'
import 'visual-weaver/style.css'
import 'katex/dist/katex.min.css'
import '@/styles/visual_weaver/playground.css'

const {
  mountEl,
  variant,
  topToolbar,
  floatingToolbar,
  editorTheme,
  height,
  placeholder,
  readonly,
  math,
  wordCount,
  codeView,
  fullscreen,
  objectControls,
  resize,
  html,
  outputTab,
  copied,
  enabledTools,
  mode,
  modeLabel,
  noToolbars,
  resolvedTheme,
  disabledTools,
  stats,
  optionsSnippet,
  allTools,
  setToolbarMode,
  toggleTool,
  bulkTools,
  copyHtml,
  reset,
  clearAll,
  focus,
} = useVisualWeaverPlayground()
</script>

<template>
  <header>
    <p class="docs-eyebrow">Getting started</p>
    <h1>Playground</h1>
    <p class="docs-lead">
      A live editor wired to a settings panel. Structural options rebuild the editor with your draft
      kept in place; the rest update the running instance through <code>setOptions()</code>. The
      snippet below is exactly what produced it.
    </p>
  </header>

  <section class="pg-section" data-ke-wide>
    <div class="pg">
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
            <span class="pg-chip"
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

      <div class="pg-panel" data-ke-toc-skip>
        <h3>Build</h3>

        <div class="pg-field">
          <span class="pg-label" id="pg-variant-label">Variant</span>
          <div class="ke-seg" role="group" aria-labelledby="pg-variant-label">
            <button type="button" :aria-pressed="variant === 'full'" @click="variant = 'full'">
              Full
            </button>
            <button type="button" :aria-pressed="variant === 'lite'" @click="variant = 'lite'">
              Lite
            </button>
          </div>
        </div>

        <div class="pg-field">
          <span class="pg-label" id="pg-mode-label">Toolbar mode</span>
          <div class="ke-seg" role="group" aria-labelledby="pg-mode-label">
            <button type="button" :aria-pressed="mode === 'both'" @click="setToolbarMode('both')">
              Both
            </button>
            <button type="button" :aria-pressed="mode === 'top'" @click="setToolbarMode('top')">
              Top
            </button>
            <button
              type="button"
              :aria-pressed="mode === 'floating'"
              @click="setToolbarMode('floating')"
            >
              Floating
            </button>
          </div>
        </div>

        <div class="pg-field">
          <span class="pg-label">Toolbars</span>
          <div class="ke-switches">
            <label class="ke-switch">
              <span>Top toolbar</span>
              <input v-model="topToolbar" type="checkbox" role="switch" />
              <span class="ke-switch-track" aria-hidden="true"><span /></span>
            </label>
            <label class="ke-switch">
              <span>Floating toolbar</span>
              <input v-model="floatingToolbar" type="checkbox" role="switch" />
              <span class="ke-switch-track" aria-hidden="true"><span /></span>
            </label>
          </div>
        </div>

        <div class="pg-field">
          <span class="pg-label" id="pg-theme-label">Editor theme</span>
          <div class="ke-seg" role="group" aria-labelledby="pg-theme-label">
            <button
              type="button"
              :aria-pressed="editorTheme === 'auto'"
              @click="editorTheme = 'auto'"
            >
              Site
            </button>
            <button
              type="button"
              :aria-pressed="editorTheme === 'light'"
              @click="editorTheme = 'light'"
            >
              Light
            </button>
            <button
              type="button"
              :aria-pressed="editorTheme === 'dark'"
              @click="editorTheme = 'dark'"
            >
              Dark
            </button>
          </div>
        </div>

        <div class="pg-field">
          <label for="pg-height" class="pg-label">
            Height
            <span class="pg-value">{{ height }}px</span>
          </label>
          <input
            id="pg-height"
            v-model.number="height"
            class="ke-range"
            type="range"
            min="180"
            max="640"
            step="20"
          />
        </div>

        <div class="pg-field">
          <label for="pg-placeholder" class="pg-label">Placeholder</label>
          <input id="pg-placeholder" v-model="placeholder" class="ke-input" type="text" />
        </div>

        <h3>Switches</h3>
        <div class="ke-switches">
          <label class="ke-switch">
            <span>Read only</span>
            <input v-model="readonly" type="checkbox" role="switch" />
            <span class="ke-switch-track" aria-hidden="true"><span /></span>
          </label>
          <label class="ke-switch">
            <span>Word count</span>
            <input v-model="wordCount" type="checkbox" role="switch" />
            <span class="ke-switch-track" aria-hidden="true"><span /></span>
          </label>
          <label class="ke-switch">
            <span>Code view</span>
            <input v-model="codeView" type="checkbox" role="switch" />
            <span class="ke-switch-track" aria-hidden="true"><span /></span>
          </label>
          <label class="ke-switch">
            <span>Fullscreen</span>
            <input v-model="fullscreen" type="checkbox" role="switch" />
            <span class="ke-switch-track" aria-hidden="true"><span /></span>
          </label>
          <label class="ke-switch">
            <span>Object controls</span>
            <input v-model="objectControls" type="checkbox" role="switch" />
            <span class="ke-switch-track" aria-hidden="true"><span /></span>
          </label>
          <label class="ke-switch">
            <span>Resize grip</span>
            <input v-model="resize" type="checkbox" role="switch" />
            <span class="ke-switch-track" aria-hidden="true"><span /></span>
          </label>
          <label class="ke-switch">
            <span>Math (KaTeX)</span>
            <input v-model="math" type="checkbox" role="switch" />
            <span class="ke-switch-track" aria-hidden="true"><span /></span>
          </label>
        </div>

        <div class="pg-tools-head">
          <h3>Tools</h3>
          <div class="pg-tools-bulk">
            <button type="button" class="pg-mini" @click="bulkTools(true)">All</button>
            <button type="button" class="pg-mini" @click="bulkTools(false)">None</button>
          </div>
        </div>

        <div class="pg-tools">
          <label v-for="tool in allTools" :key="tool">
            <input
              type="checkbox"
              :checked="enabledTools.has(tool)"
              @change="toggleTool(tool, ($event.target as HTMLInputElement).checked)"
            />
            {{ tool }}
          </label>
        </div>
      </div>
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
