<script setup lang="ts">
import CodeTabs from '@/components/visual_weaver/CodeTabs.vue'

const htmlPage = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Visual Weaver example</title>
  <link rel="stylesheet"
        href="https://cdn.jsdelivr.net/gh/KEHEM-IT/Visual-Weaver@v1.3.3/cdn/visual-weaver.css">
</head>
<body>
  <form method="post" action="/articles">
    <textarea id="article" name="article"></textarea>
    <button type="submit">Save</button>
  </form>

  <script src="https://cdn.jsdelivr.net/gh/KEHEM-IT/Visual-Weaver@v1.3.3/cdn/visual-weaver.umd.js"><\/script>
  <script>
    const editor = new VisualWeaver('#article', {
      mode: 'both',
      placeholder: 'Write an article…'
    })
  <\/script>
</body>
</html>`

const esm = `import VisualWeaver from 'visual-weaver'
import 'visual-weaver/style.css'

const editor = new VisualWeaver('#article', {
  mode: 'both',
  height: 360,
  placeholder: 'Write an article…',
  value: '<p>Start editing here.</p>',
  onChange(html) {
    console.log(html)
  }
})

// Read the current HTML when the user saves.
const html = editor.getValue()`

const readWrite = `editor.getValue()          // HTML string
editor.getText()           // plain text
editor.setValue('<p>New draft</p>')
editor.focus()             // move the caret into the editor`

const destroy = `import { onMounted, onBeforeUnmount, ref } from 'vue'

const host = ref<HTMLElement | null>(null)
let editor: VisualWeaver | null = null

onMounted(() => {
  if (host.value) editor = new VisualWeaver(host.value, { mode: 'both' })
})

onBeforeUnmount(() => {
  editor?.destroy()
  editor = null
})`
</script>

<template>
  <header>
    <p class="docs-eyebrow">Getting started</p>
    <h1>Quick start</h1>
    <p class="docs-lead">
      Mount an editor on a page, format some text, read the HTML back out. No build step required
      for the first example.
    </p>
  </header>

  <section>
    <h2>1. Add a host element</h2>
    <p>
      Use a <code>&lt;textarea&gt;</code> when the editor lives in a form, so the field keeps its
      <code>name</code>. Use a <code>&lt;div&gt;</code> when you manage the value through the API.
    </p>
    <pre><code>&lt;textarea id="article" name="article"&gt;&lt;/textarea&gt;</code></pre>
  </section>

  <section>
    <h2>2. Load the stylesheet and the script</h2>
    <pre><code>{{ htmlPage }}</code></pre>
    <p>
      Open the file in a browser and select some text. The floating toolbar appears above the
      selection; the top toolbar stays in place.
    </p>
  </section>

  <section>
    <h2>3. Use it from a bundled project</h2>
    <CodeTabs
      label="Module system"
      :tabs="[
        { label: 'ES module', icon: 'js', code: esm },
        { label: 'Cleanup', icon: 'broom', code: destroy },
      ]"
    />
  </section>

  <section>
    <h2>4. Read and write content</h2>
    <p>Four methods cover most integrations:</p>
    <pre><code>{{ readWrite }}</code></pre>
    <div class="docs-callout is-tip">
      <i class="fa-solid fa-lightbulb" aria-hidden="true"></i>
      <div>
        <strong>Forms</strong>
        <p>
          When the host is a textarea, Visual Weaver mirrors the content into the field on every
          change. If you offer the HTML source view, exit that view before submitting so the
          textarea holds the latest source edits.
        </p>
      </div>
    </div>
  </section>

  <section>
    <h2>5. Keep the options you need</h2>
    <p>
      A compact configuration for a typical article form. Everything not listed falls back to the
      default described in <RouterLink :to="{ name: 'vw-settings' }">Editor settings</RouterLink>.
    </p>
    <pre><code>new VisualWeaver('#article', {
  mode: 'both',            // 'top' | 'floating' | 'both'
  theme: 'auto',            // 'light' | 'dark' | 'auto'
  height: 320,
  disabledTools: ['video', 'table']
})</code></pre>
  </section>
</template>
