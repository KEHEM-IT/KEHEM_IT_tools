<script setup lang="ts">
const csr = `import { onMounted, onBeforeUnmount } from 'vue'
import VisualWeaver from 'visual-weaver'
import 'visual-weaver/style.css'

let editor: VisualWeaver | null = null

onMounted(() => {
  editor = new VisualWeaver('#article', { mode: 'both' })
})

onBeforeUnmount(() => {
  editor?.destroy()
  editor = null
})`
</script>

<template>
  <header>
    <p class="docs-eyebrow">Reference</p>
    <h1>Troubleshooting</h1>
    <p class="docs-lead">The issues that come up most often, and where to look first.</p>
  </header>

  <section>
    <h2>Symptom → cause</h2>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Symptom</th>
            <th scope="col">Likely cause</th>
            <th scope="col">Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>VisualWeaver is not defined</code></td>
            <td>The browser bundle did not load, or loaded before the element existed.</td>
            <td>Check the script URL and its position — after the target element.</td>
          </tr>
          <tr>
            <td>Editor renders unstyled</td>
            <td>The stylesheet is missing or from a different release tag.</td>
            <td>Load the CSS and JS from the same version.</td>
          </tr>
          <tr>
            <td>No floating toolbar</td>
            <td>The mode is <code>'top'</code>, or the selection is collapsed.</td>
            <td>
              Use <code>'floating'</code> or <code>'both'</code> and select a non-empty range inside
              the editor.
            </td>
          </tr>
          <tr>
            <td>DOM error during server rendering</td>
            <td>The editor was constructed outside the browser.</td>
            <td>Construct it only after client mount.</td>
          </tr>
          <tr>
            <td>Form submits empty content</td>
            <td>The host is not a textarea, or source view was left open.</td>
            <td>
              Initialize a textarea with a <code>name</code>, or read <code>getValue()</code> at
              submit time. Exit source view before submitting.
            </td>
          </tr>
          <tr>
            <td>Math button missing</td>
            <td><code>math</code> is off, or KaTeX is not loaded.</td>
            <td>Set <code>math: true</code>, load KaTeX, or pass <code>mathRenderer</code>.</td>
          </tr>
          <tr>
            <td>Image upload returns nothing</td>
            <td>
              The endpoint's field name differs from <code>file</code>, or the response shape is not
              recognised.
            </td>
            <td>Set <code>imageUploadField</code>, or return <code>{ "url": "…" }</code>.</td>
          </tr>
          <tr>
            <td>Two editors interfere</td>
            <td>Both were initialized on the same element.</td>
            <td>Call <code>destroy()</code> before re-initializing, or use distinct hosts.</td>
          </tr>
          <tr>
            <td>Content looks different after saving</td>
            <td>A sanitizer on the server removed tags or attributes.</td>
            <td>
              Extend the allow-list (for example MathML, citation ids) to match what the editor
              emits.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <section>
    <h2>Server-side rendering</h2>
    <p>
      The constructor touches <code>document</code>, so it must run in the browser. In a
      server-rendered framework, mount first and destroy on unmount:
    </p>
    <pre><code>{{ csr }}</code></pre>
    <p>Nuxt users can also scope the plugin to the client with a <code>.client.ts</code> suffix.</p>
  </section>

  <section>
    <h2>Production notes</h2>
    <ul>
      <li>
        <strong>Untrusted content:</strong> the built-in filtering is not a security boundary.
        Validate and sanitize submitted HTML on the server before storing or rendering it. Use
        <code>textContent</code> when showing raw source.
      </li>
      <li>
        <strong>Browser behaviour:</strong> native <code>contenteditable</code> and deprecated
        <code>execCommand</code> underpin formatting. Test selection, paste and undo in your
        supported browsers and on mobile.
      </li>
      <li>
        <strong>Math without KaTeX:</strong> saved formulas are MathML, so published pages do not
        need KaTeX. Older WebViews may not render MathML at all.
      </li>
      <li>
        <strong>Height:</strong> the editor grows with its content; <code>height</code> sets a
        minimum, not a fixed box.
      </li>
    </ul>
  </section>

  <section>
    <h2>Getting help</h2>
    <p>
      If something is not covered here, check the
      <a href="https://github.com/KEHEM-IT/Visual-Weaver/issues" target="_blank" rel="noreferrer"
        >issue tracker</a
      >
      or the
      <a href="https://github.com/KEHEM-IT/Visual-Weaver" target="_blank" rel="noreferrer"
        >repository</a
      >
      for the source and examples.
    </p>
  </section>
</template>
