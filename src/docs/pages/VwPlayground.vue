<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import VisualWeaver from 'visual-weaver'
import 'visual-weaver/style.css'
import { theme as siteTheme } from '@/composables/useTheme'

/* ------------------------------------------------------------------ state */

const mountEl = ref<HTMLElement | null>(null)
const editor = shallowRef<VisualWeaver | null>(null)
/** Bumped whenever the instance is recreated, so option-bound watchers only fire on demand. */
const instance = ref(0)

const variant = ref<'full' | 'lite'>('full')
/** Two independent switches: the pinned toolbar and the one that follows the selection. */
const topToolbar = ref(true)
const floatingToolbar = ref(true)
/** 'auto' follows the site theme. */
const editorTheme = ref<'auto' | 'light' | 'dark'>('auto')
const height = ref(300)
const placeholder = ref('Write something…')
const readonly = ref(false)
const wordCount = ref(true)
const codeView = ref(true)
const fullscreen = ref(true)
const objectControls = ref(true)
const resize = ref(true)

/** Visual Weaver only knows `top` / `floating` / `both`; map the two switches onto it. */
const mode = computed<'top' | 'floating' | 'both'>(() => {
  if (topToolbar.value && floatingToolbar.value) return 'both'
  if (floatingToolbar.value) return 'floating'
  return 'top'
})

/** What the editor is actually showing, for the chips and the options snippet. */
const modeLabel = computed(() => {
  if (topToolbar.value && floatingToolbar.value) return 'both toolbars'
  if (floatingToolbar.value) return 'floating only'
  if (topToolbar.value) return 'top only'
  return 'no toolbar'
})

/** `mode: 'top'` still renders a top toolbar, so "nothing" needs the tools stripped too. */
const noToolbars = computed(() => !topToolbar.value && !floatingToolbar.value)

function setToolbarMode(next: 'top' | 'floating' | 'both') {
  topToolbar.value = next !== 'floating'
  floatingToolbar.value = next !== 'top'
}

const resolvedTheme = computed<'light' | 'dark'>(() =>
  editorTheme.value === 'auto' ? siteTheme.value : editorTheme.value,
)

const themeNote = computed(() => {
  if (editorTheme.value === 'auto') {
    return `Following the site theme — currently ${siteTheme.value}. Switch the site theme with the sun/moon button in the top bar.`
  }
  return `Pinned to ${editorTheme.value}, independent of the site theme.`
})

const starter = `<h2>Visual Weaver playground</h2>
<p>Select a word and try the <strong>floating toolbar</strong>. The top toolbar carries the rest of the tools.</p>
<ul>
  <li>Bold, italic, underline, colours and styles</li>
  <li>Tables, images, video embeds and citations</li>
  <li>HTML source view and fullscreen</li>
</ul>`

/**
 * Visual Weaver paints the placeholder with `.visual-weaver-editable:empty::before`,
 * so an emptied editor must have a genuinely empty body — a `<p><br></p>` would hide it.
 */
const EMPTY = ''

const html = ref(starter)
const text = ref('')
const outputTab = ref<'html' | 'preview' | 'options'>('html')
const copied = ref(false)

const allTools = [
  'undo',
  'redo',
  'style',
  'font',
  'fontsize',
  'color',
  'bold',
  'italic',
  'underline',
  'strikethrough',
  'subscript',
  'superscript',
  'reference',
  'clear',
  'align',
  'ul',
  'ol',
  'indent',
  'outdent',
  'link',
  'image',
  'video',
  'table',
  'hr',
  'blockquote',
  'code',
  'codeview',
  'fullscreen',
]

const enabledTools = ref<Set<string>>(new Set(allTools))

const disabledTools = computed(() => allTools.filter((tool) => !enabledTools.value.has(tool)))

function toggleTool(tool: string, on: boolean) {
  const next = new Set(enabledTools.value)
  if (on) next.add(tool)
  else next.delete(tool)
  enabledTools.value = next
}

function bulkTools(on: boolean) {
  enabledTools.value = new Set(on ? allTools : [])
}

/* ------------------------------------------------------------ editor setup */

function createEditor() {
  if (!mountEl.value) return
  editor.value?.destroy()
  editor.value = new VisualWeaver(mountEl.value, {
    variant: variant.value,
    mode: mode.value,
    theme: resolvedTheme.value,
    height: height.value,
    placeholder: placeholder.value,
    readonly: readonly.value,
    wordCount: wordCount.value,
    codeView: codeView.value,
    fullscreen: fullscreen.value,
    objectControls: objectControls.value,
    resize: resize.value,
    // With both switches off, disabling the tools removes the toolbars entirely.
    disabledTools: (noToolbars.value ? allTools : disabledTools.value) as never,
    value: html.value,
    onChange(nextHtml, nextText) {
      // Keep the draft, but store an emptied body as '' so the placeholder can return.
      html.value = nextText.trim() ? nextHtml : ''
      text.value = nextText
    },
    onReady(instance) {
      text.value = instance.getText()
    },
  })
  instance.value += 1
}

onMounted(() => {
  createEditor()
})

onBeforeUnmount(() => {
  editor.value?.destroy()
  editor.value = null
})

/* ----------------------------------------------------- live option settling */

/** Options that need a fresh instance: the variant builds different toolbar markup. */
watch(variant, async () => {
  await nextTick()
  createEditor()
})

/**
 * The toolbar layout is baked into the DOM when the instance is created — `setOptions()`
 * only knows height, placeholder, readonly and theme — so the two toolbar switches (and
 * therefore the effective `mode`) rebuild the instance with the draft kept in place.
 */
watch([topToolbar, floatingToolbar], async () => {
  await nextTick()
  createEditor()
})

/** These can be applied to the running instance without losing the caret. */
watch(
  [height, placeholder, readonly, instance],
  () => {
    const current = editor.value
    if (!current) return
    current.setOptions({
      height: height.value,
      placeholder: placeholder.value,
      readonly: readonly.value,
    })
  },
  { flush: 'post' },
)

/** The editor theme follows the resolved theme (site theme when set to auto). */
watch(
  resolvedTheme,
  (next) => {
    editor.value?.setOptions({ theme: next })
  },
  { flush: 'post' },
)

/** Toolbar layout changes need a rebuild, because the buttons are built once. */
watch(
  disabledTools,
  async () => {
    await nextTick()
    createEditor()
  },
  { deep: true },
)

watch([wordCount, codeView, fullscreen, objectControls, resize], async () => {
  await nextTick()
  createEditor()
})

/* ------------------------------------------------------------------ output */

async function copyHtml() {
  if (!navigator.clipboard?.writeText) return
  await navigator.clipboard.writeText(html.value).catch(() => {})
  copied.value = true
  window.setTimeout(() => (copied.value = false), 1600)
}

function reset() {
  html.value = starter
  createEditor()
}

function clearAll() {
  html.value = EMPTY
  createEditor()
  void nextTick(() => editor.value?.focus())
}

const stats = computed(() => {
  const words = text.value.trim() ? text.value.trim().split(/\s+/).length : 0
  return { words, chars: text.value.length }
})

const optionsSnippet = computed(() => {
  const lines = [
    `variant: '${variant.value}'`,
    `mode: '${mode.value}'`,
    `theme: '${resolvedTheme.value}'`,
    `height: ${height.value}`,
    `placeholder: '${placeholder.value}'`,
  ]
  if (noToolbars.value) lines.push('disabledTools: [/* every tool */]')
  if (readonly.value) lines.push('readonly: true')
  if (!wordCount.value) lines.push('wordCount: false')
  if (!codeView.value) lines.push('codeView: false')
  if (!fullscreen.value) lines.push('fullscreen: false')
  if (!objectControls.value) lines.push('objectControls: false')
  if (!resize.value) lines.push('resize: false')
  if (disabledTools.value.length) {
    lines.push(`disabledTools: [${disabledTools.value.map((tool) => `'${tool}'`).join(', ')}]`)
  }
  return `new VisualWeaver('#article', {\n  ${lines.join(',\n  ')}\n})`
})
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

  <section class="pg-section">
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

        <div ref="mountEl" class="pg-mount" />

        <div class="pg-stage-foot">
          <button type="button" class="docs-link-btn" @click="reset">
            <i class="fa-solid fa-rotate-left" aria-hidden="true"></i>
            Reset content
          </button>
          <button type="button" class="docs-link-btn" @click="clearAll">
            <i class="fa-solid fa-eraser" aria-hidden="true"></i>
            Empty it
          </button>
          <button type="button" class="docs-link-btn" @click="editor?.focus()">
            <i class="fa-solid fa-arrow-pointer" aria-hidden="true"></i>
            Focus
          </button>
        </div>
      </div>

      <div class="pg-panel">
        <h3>Build</h3>

        <div class="pg-field">
          <span class="pg-label" id="pg-variant-label">Variant</span>
          <div class="pg-seg" role="group" aria-labelledby="pg-variant-label">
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
          <div class="pg-seg pg-seg-3" role="group" aria-labelledby="pg-mode-label">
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
          <div class="pg-switches">
            <label class="pg-toggle">
              <span>Top toolbar</span>
              <input v-model="topToolbar" type="checkbox" role="switch" />
              <span class="pg-toggle-track" aria-hidden="true"><span /></span>
            </label>
            <label class="pg-toggle">
              <span>Floating toolbar</span>
              <input v-model="floatingToolbar" type="checkbox" role="switch" />
              <span class="pg-toggle-track" aria-hidden="true"><span /></span>
            </label>
          </div>
          <p class="pg-hint">
            {{
              noToolbars
                ? 'Both toolbars are off — the editor is a plain writing area.'
                : `Showing ${modeLabel} (mode: '${mode}').`
            }}
            Select text to raise the floating bar.
          </p>
        </div>

        <div class="pg-field">
          <span class="pg-label" id="pg-theme-label">Editor theme</span>
          <div class="pg-seg pg-seg-3" role="group" aria-labelledby="pg-theme-label">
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
          <p class="pg-hint">{{ themeNote }}</p>
        </div>

        <div class="pg-field">
          <label for="pg-height" class="pg-label">
            Height
            <span class="pg-value">{{ height }}px</span>
          </label>
          <input
            id="pg-height"
            v-model.number="height"
            class="pg-range"
            type="range"
            min="180"
            max="640"
            step="20"
          />
        </div>

        <div class="pg-field">
          <label for="pg-placeholder" class="pg-label">Placeholder</label>
          <input id="pg-placeholder" v-model="placeholder" type="text" />
        </div>

        <h3>Switches</h3>
        <div class="pg-switches">
          <label class="pg-toggle">
            <span>Read only</span>
            <input v-model="readonly" type="checkbox" role="switch" />
            <span class="pg-toggle-track" aria-hidden="true"><span /></span>
          </label>
          <label class="pg-toggle">
            <span>Word count</span>
            <input v-model="wordCount" type="checkbox" role="switch" />
            <span class="pg-toggle-track" aria-hidden="true"><span /></span>
          </label>
          <label class="pg-toggle">
            <span>Code view</span>
            <input v-model="codeView" type="checkbox" role="switch" />
            <span class="pg-toggle-track" aria-hidden="true"><span /></span>
          </label>
          <label class="pg-toggle">
            <span>Fullscreen</span>
            <input v-model="fullscreen" type="checkbox" role="switch" />
            <span class="pg-toggle-track" aria-hidden="true"><span /></span>
          </label>
          <label class="pg-toggle">
            <span>Object controls</span>
            <input v-model="objectControls" type="checkbox" role="switch" />
            <span class="pg-toggle-track" aria-hidden="true"><span /></span>
          </label>
          <label class="pg-toggle">
            <span>Resize grip</span>
            <input v-model="resize" type="checkbox" role="switch" />
            <span class="pg-toggle-track" aria-hidden="true"><span /></span>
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

    <div class="pg-output">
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
        <button type="button" class="docs-link-btn pg-copy" @click="copyHtml">
          <i :class="copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'" aria-hidden="true"></i>
          {{ copied ? 'Copied' : 'Copy' }}
        </button>
      </div>

      <pre v-if="outputTab === 'html'"><code>{{ html }}</code></pre>
      <div v-else-if="outputTab === 'preview'" class="pg-preview" v-html="html" />
      <pre v-else><code>{{ optionsSnippet }}</code></pre>
    </div>

    <p class="pg-note">
      <strong>How it works.</strong> Variant, tool selection and footer switches rebuild the
      instance; mode, height, placeholder, read-only and theme go through
      <code>setOptions()</code> on the running instance. <code>theme: 'auto'</code> here resolves to
      the site theme so the editor follows the page.
    </p>
  </section>
</template>
