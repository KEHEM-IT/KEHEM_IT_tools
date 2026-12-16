<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import VisualWeaver from 'visual-weaver'
import 'visual-weaver/style.css'

/* ------------------------------------------------------------------ state */

const mountEl = ref<HTMLElement | null>(null)
const editor = shallowRef<VisualWeaver | null>(null)

const variant = ref<'full' | 'lite'>('full')
const mode = ref<'top' | 'floating' | 'both'>('both')
const theme = ref<'light' | 'dark' | 'auto'>('light')
const height = ref(300)
const placeholder = ref('Write something…')
const readonly = ref(false)
const wordCount = ref(true)
const codeView = ref(true)
const fullscreen = ref(true)
const objectControls = ref(true)
const resize = ref(true)

const starter = `<h2>Visual Weaver playground</h2>
<p>Select a word and try the <strong>floating toolbar</strong>. The top toolbar carries the rest of the tools.</p>
<ul>
  <li>Bold, italic, underline, colours and styles</li>
  <li>Tables, images, video embeds and citations</li>
  <li>HTML source view and fullscreen</li>
</ul>`

const html = ref(starter)
const text = ref('')
const outputTab = ref<'html' | 'preview'>('html')
const copied = ref(false)

const allTools = [
  'undo', 'redo', 'style', 'font', 'fontsize', 'color',
  'bold', 'italic', 'underline', 'strikethrough', 'subscript', 'superscript', 'reference', 'clear',
  'align', 'ul', 'ol', 'indent', 'outdent',
  'link', 'image', 'video', 'table', 'hr',
  'blockquote', 'code', 'codeview', 'fullscreen',
]

const enabledTools = ref<Set<string>>(new Set(allTools))

const disabledTools = computed(() => allTools.filter((tool) => !enabledTools.value.has(tool)))

function toggleTool(tool: string, on: boolean) {
  const next = new Set(enabledTools.value)
  if (on) next.add(tool)
  else next.delete(tool)
  enabledTools.value = next
}

/* ------------------------------------------------------------------ editor */

function createEditor() {
  if (!mountEl.value) return
  editor.value?.destroy()
  editor.value = new VisualWeaver(mountEl.value, {
    variant: variant.value,
    mode: mode.value,
    theme: theme.value,
    height: height.value,
    placeholder: placeholder.value,
    readonly: readonly.value,
    wordCount: wordCount.value,
    codeView: codeView.value,
    fullscreen: fullscreen.value,
    objectControls: objectControls.value,
    resize: resize.value,
    disabledTools: disabledTools.value as never,
    value: html.value,
    onChange(nextHtml, nextText) {
      html.value = nextHtml
      text.value = nextText
    },
    onReady(instance) {
      text.value = instance.getText()
    },
  })
}

/* Rebuild when an option changes, keeping the current document. */
watch(
  [variant, mode, theme, height, placeholder, readonly, wordCount, codeView, fullscreen, objectControls, resize, disabledTools],
  async () => {
    await nextTick()
    createEditor()
  },
)

onMounted(() => {
  createEditor()
})

onBeforeUnmount(() => {
  editor.value?.destroy()
  editor.value = null
})

/* ------------------------------------------------------------------ output */

async function copyHtml() {
  await navigator.clipboard?.writeText(html.value)
  copied.value = true
  window.setTimeout(() => (copied.value = false), 1600)
}

function reset() {
  html.value = starter
  createEditor()
}

const stats = computed(() => {
  const words = text.value.trim() ? text.value.trim().split(/\s+/).length : 0
  return { words, chars: text.value.length }
})

const optionsSnippet = computed(() => {
  const lines = [
    `variant: '${variant.value}'`,
    `mode: '${mode.value}'`,
    `theme: '${theme.value}'`,
    `height: ${height.value}`,
    `placeholder: '${placeholder.value}'`,
  ]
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
      A live editor wired to a settings panel. Change an option and the editor is rebuilt with your
      current draft kept in place. The snippet below the panel is exactly what produced it.
    </p>
  </header>

  <section>
    <div class="pg">
      <div class="pg-stage">
        <div class="pg-stage-head">
          <span class="pg-dot" />
          Live editor
          <span style="margin-left: auto; font-weight: 500">
            {{ stats.words }} words · {{ stats.chars }} chars
          </span>
        </div>

        <div ref="mountEl" class="pg-mount" />

        <div class="pg-stage-foot">
          <button type="button" class="docs-link-btn" @click="reset">
            <i class="fa-solid fa-rotate-left" aria-hidden="true"></i>
            Reset content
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
          <label for="pg-variant">Variant</label>
          <select id="pg-variant" v-model="variant">
            <option value="full">Full</option>
            <option value="lite">Lite preset</option>
          </select>
        </div>

        <div class="pg-field">
          <label for="pg-mode">Mode</label>
          <select id="pg-mode" v-model="mode">
            <option value="both">both</option>
            <option value="top">top</option>
            <option value="floating">floating</option>
          </select>
        </div>

        <div class="pg-field">
          <label for="pg-theme">Theme</label>
          <select id="pg-theme" v-model="theme">
            <option value="light">light</option>
            <option value="dark">dark</option>
            <option value="auto">auto</option>
          </select>
        </div>

        <div class="pg-field">
          <label for="pg-height">Height</label>
          <input id="pg-height" v-model.number="height" type="number" min="160" max="720" step="20" />
        </div>

        <div class="pg-field">
          <label for="pg-placeholder">Placeholder</label>
          <input id="pg-placeholder" v-model="placeholder" type="text" />
        </div>

        <h3>Switches</h3>
        <label class="pg-switch">
          Read only
          <input v-model="readonly" type="checkbox" />
        </label>
        <label class="pg-switch">
          Word count
          <input v-model="wordCount" type="checkbox" />
        </label>
        <label class="pg-switch">
          Code view
          <input v-model="codeView" type="checkbox" />
        </label>
        <label class="pg-switch">
          Fullscreen
          <input v-model="fullscreen" type="checkbox" />
        </label>
        <label class="pg-switch">
          Object controls
          <input v-model="objectControls" type="checkbox" />
        </label>
        <label class="pg-switch">
          Resize grip
          <input v-model="resize" type="checkbox" />
        </label>

        <h3>Tools</h3>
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
        <div class="pg-tabs">
          <button
            type="button"
            :aria-selected="outputTab === 'html'"
            @click="outputTab = 'html'"
          >
            <i class="fa-solid fa-code" aria-hidden="true"></i>
            HTML
          </button>
          <button
            type="button"
            :aria-selected="outputTab === 'preview'"
            @click="outputTab = 'preview'"
          >
            <i class="fa-solid fa-eye" aria-hidden="true"></i>
            Preview
          </button>
        </div>
        <span style="display: flex; gap: 0.4rem">
          <button type="button" class="docs-link-btn" style="height: 28px" @click="copyHtml">
            <i :class="copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'" aria-hidden="true"></i>
            {{ copied ? 'Copied' : 'Copy' }}
          </button>
        </span>
      </div>

      <pre v-if="outputTab === 'html'"><code>{{ html }}</code></pre>
      <div v-else class="pg-preview" v-html="html" />
    </div>

    <h2>Options behind this editor</h2>
    <pre><code>{{ optionsSnippet }}</code></pre>
    <p class="pg-note">
      The panel rebuilds the instance whenever an option changes, which is the same thing you would
      do in your app after the user saves. For live changes without a rebuild, use
      <code>setOptions()</code> and <code>setReadonly()</code>.
    </p>
  </section>
</template>
