<script setup lang="ts">
import CodeTabs from '@/components/visual_weaver/CodeTabs.vue'

const vueWrapper = `<!-- components/VisualWeaver.vue -->
<\script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import VisualWeaver from 'visual-weaver'
import type { VisualWeaverOptions } from 'visual-weaver'

const props = withDefaults(defineProps<{
  modelValue?: string
  height?: number | string
  placeholder?: string
  mode?: 'top' | 'floating' | 'both'
  theme?: 'light' | 'dark' | 'auto'
  options?: VisualWeaverOptions
}>(), { height: 300, placeholder: 'Write something…', theme: 'light' })

const emit = defineEmits<{
  'update:modelValue': [html: string]
  change: [html: string, text: string]
}>()

const container = ref<HTMLElement | null>(null)
let editor: VisualWeaver | null = null

onMounted(() => {
  if (!container.value) return
  editor = new VisualWeaver(container.value, {
    ...props.options,
    height: props.height,
    placeholder: props.placeholder,
    mode: props.mode,
    theme: props.theme,
    value: props.modelValue,
    onChange: (html, text) => {
      emit('update:modelValue', html)
      emit('change', html, text)
    }
  })
})

watch(() => props.modelValue, (val) => {
  if (editor && val !== undefined && editor.getValue() !== val) editor.setValue(val)
})

onBeforeUnmount(() => {
  editor?.destroy()
  editor = null
})
<\/script>

<template>
  <div ref="container" />
</template>`

const vueUsage = `<\script setup lang="ts">
import { ref } from 'vue'
import VisualWeaver from ${"'@/components/VisualWeaver.vue'"}

const html = ref('<p>Start writing…</p>')
<\/script>

<template>
  <VisualWeaver v-model="html" :height="320" placeholder="Write…" />
</template>`

const reactWrapper = `// VisualWeaver.tsx
import { useEffect, useRef } from 'react'
import VisualWeaver from 'visual-weaver'
import type { VisualWeaverOptions } from 'visual-weaver'

export interface VisualWeaverProps extends Omit<VisualWeaverOptions, 'value' | 'onChange'> {
  value?: string
  onChange?: (html: string, text: string) => void
  onReady?: (editor: VisualWeaver) => void
}

export default function VisualWeaverReact({
  value,
  onChange,
  onReady,
  ...options
}: VisualWeaverProps) {
  const ref = useRef<HTMLDivElement>(null)
  const editorRef = useRef<VisualWeaver | null>(null)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange
  const valueRef = useRef(value)
  valueRef.current = value

  useEffect(() => {
    if (!ref.current) return
    const editor = new VisualWeaver(ref.current, {
      ...options,
      value: valueRef.current,
      onChange: (html, text) => onChangeRef.current?.(html, text),
      onReady: (ed) => onReady?.(ed as unknown as VisualWeaver)
    })
    editorRef.current = editor
    return () => {
      editor.destroy()
      editorRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const editor = editorRef.current
    if (editor && value !== undefined && editor.getValue() !== value) editor.setValue(value)
  }, [value])

  return <div ref={ref} />
}`

const reactUsage = `'use client'

import { useState } from 'react'
import VisualWeaver from ${"'./VisualWeaver'"}
import 'visual-weaver/style.css'

export default function ArticleEditor() {
  const [html, setHtml] = useState('<p>Hello</p>')
  return <VisualWeaver value={html} onChange={setHtml} height={320} />
}`

const nextUsage = `'use client'

import dynamic from 'next/dynamic'
import 'visual-weaver/style.css'

const VisualWeaver = dynamic(() => import('./VisualWeaver'), { ssr: false })

export default function Page() {
  return <VisualWeaver value="<p>Hello</p>" onChange={(html) => console.log(html)} />
}`

const nuxtConfig = `// nuxt.config.ts
export default defineNuxtConfig({
  css: ['visual-weaver/style.css']
})`

const nuxtUsage = `<VisualWeaver v-model="html" :height="320" />`

const vanilla = `import VisualWeaver from 'visual-weaver'
import 'visual-weaver/style.css'

const editor = new VisualWeaver('#article', {
  value: '<p>Start writing…</p>',
  mode: 'both'
})

document.querySelector('#read').onclick = () => {
  document.querySelector('#output').textContent = editor.getValue()
}

// Call editor.destroy() before removing its host in a routed app.`
</script>

<template>
  <header>
    <p class="docs-eyebrow">Integrations</p>
    <h1>Frameworks</h1>
    <p class="docs-lead">
      Copy-ready wrappers for the browser frameworks. Each one creates the editor after mount,
      removes it on unmount, and keeps the value in sync.
    </p>
  </header>

  <section>
    <h2>The one rule</h2>
    <div class="docs-callout is-info">
      <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
      <div>
        <strong>Mount first, then construct</strong>
        <p>
          The editor needs a real DOM node. Create it after the component mounts and call
          <code>editor.destroy()</code> before the component unmounts. Never construct it during
          server rendering.
        </p>
      </div>
    </div>
  </section>

  <section>
    <h2>Vue 3</h2>
    <p>
      The wrapper below supports <code>v-model</code>, so the parent holds the HTML and the editor
      pushes every change upward. Import the stylesheet once in your app entry.
    </p>
    <CodeTabs
      label="Vue"
      :tabs="[
        { label: 'Component', icon: 'vuejs', code: vueWrapper },
        { label: 'Usage', icon: 'code', code: vueUsage },
      ]"
    />
    <p>
      This very documentation site uses the same pattern — the editor in the
      <RouterLink :to="{ name: 'vw-playground' }">playground</RouterLink> is a Vue wrapper around
      the published package.
    </p>
  </section>

  <section>
    <h2>Nuxt 3</h2>
    <p>
      Reuse the Vue wrapper, add the stylesheet to your Nuxt config, and optionally register a
      client-only plugin for imperative use.
    </p>
    <pre><code>{{ nuxtConfig }}</code></pre>
    <pre><code>{{ nuxtUsage }}</code></pre>
    <p>A client plugin exposing a helper:</p>
    <pre><code>// plugins/visual-weaver.client.ts
import VisualWeaver from 'visual-weaver'
import type { VisualWeaverOptions } from 'visual-weaver'

export default defineNuxtPlugin(() => {
  return {
    provide: {
      visualWeaver: (target: string | HTMLElement, options: VisualWeaverOptions = {}) =>
        new VisualWeaver(target, options)
    }
  }
})</code></pre>
  </section>

  <section>
    <h2>React 18 / 19</h2>
    <CodeTabs
      label="React"
      :tabs="[
        { label: 'Component', icon: 'react', code: reactWrapper },
        { label: 'Usage', icon: 'code', code: reactUsage },
      ]"
    />
    <p>
      The wrapper is controlled: when the <code>value</code> prop changes from outside, the editor
      content is replaced. The refs around <code>onChange</code> keep the editor from being
      recreated on every render.
    </p>
  </section>

  <section>
    <h2>Next.js (App Router)</h2>
    <p>
      The App Router is server-first, so the editor must be a Client Component loaded with
      <code>ssr: false</code>.
    </p>
    <pre><code>{{ nextUsage }}</code></pre>
    <p>Reuse the React wrapper above as <code>./VisualWeaver</code>.</p>
  </section>

  <section>
    <h2>Vanilla JavaScript</h2>
    <p>With a bundler such as Vite, import the package directly. Nothing else is required.</p>
    <pre><code>{{ vanilla }}</code></pre>
  </section>

  <section>
    <h2>Framework checklist</h2>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Step</th>
            <th scope="col">Why</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Import the CSS once</td>
            <td>The toolbar and dialogs need the stylesheet to render correctly.</td>
          </tr>
          <tr>
            <td>Create in a mount hook</td>
            <td>The constructor needs a DOM element.</td>
          </tr>
          <tr>
            <td>Destroy on unmount</td>
            <td>Removes document-level listeners and dialogs.</td>
          </tr>
          <tr>
            <td>Guard value sync</td>
            <td>
              Compare with <code>getValue()</code> before calling <code>setValue()</code> to avoid
              caret jumps.
            </td>
          </tr>
          <tr>
            <td>Render HTML safely</td>
            <td>Sanitize on the server before displaying user-submitted content.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
