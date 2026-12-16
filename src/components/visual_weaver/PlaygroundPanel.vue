<script setup lang="ts">
import { useVisualWeaverPlaygroundContext } from '@/composables/visual_weaver/useVisualWeaverPlayground'

/**
 * The settings panel of the live editor. It reads the instance its parent
 * `<PlaygroundStage>` provides, so the stage and the panel stay in sync without the
 * page passing props or listening to events. Rendered in the stage's `panel` slot.
 */
const {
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
  enabledTools,
  mode,
  allTools,
  setToolbarMode,
  toggleTool,
  bulkTools,
} = useVisualWeaverPlaygroundContext()
</script>

<template>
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
        <button type="button" :aria-pressed="editorTheme === 'auto'" @click="editorTheme = 'auto'">
          Site
        </button>
        <button
          type="button"
          :aria-pressed="editorTheme === 'light'"
          @click="editorTheme = 'light'"
        >
          Light
        </button>
        <button type="button" :aria-pressed="editorTheme === 'dark'" @click="editorTheme = 'dark'">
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
</template>
