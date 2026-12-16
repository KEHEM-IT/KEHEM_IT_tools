<script setup lang="ts">
import CodeTabs from '@/components/visual_weaver/CodeTabs.vue'

const cdnLite = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/KEHEM-IT/Visual-Weaver@v1.3.3/cdn/visual-weaver-lite.css">
<textarea id="article" name="article"></textarea>
<script src="https://cdn.jsdelivr.net/gh/KEHEM-IT/Visual-Weaver@v1.3.3/cdn/visual-weaver-lite.umd.js"><\/script>
<script>new VisualWeaverLite('#article')<\/script>`

const npmLite = `import VisualWeaverLite from 'visual-weaver/lite'
import 'visual-weaver/lite.css'

const editor = new VisualWeaverLite('#article', { mode: 'both' })`

const variant = `import VisualWeaver from 'visual-weaver'
import 'visual-weaver/style.css'

// Compact toolbar, full bundle
const editor = new VisualWeaver('#article', { variant: 'lite' })`

const api = `editor.getValue()
editor.getText()
editor.setValue('<p>Updated</p>')
editor.focus()
editor.exec('bold')
editor.insertReference('1', 'A Brief History of Time — Stephen Hawking')
editor.destroy()`
</script>

<template>
  <header>
    <p class="docs-eyebrow">Builds</p>
    <h1>Lite build</h1>
    <p class="docs-lead">
      A smaller editor for everyday formatting. Roughly a quarter of the Full bundle's JavaScript
      and a fifth of its CSS.
    </p>
  </header>

  <section>
    <h2>What Lite includes</h2>
    <div class="docs-cards">
      <div class="docs-card">
        <span class="docs-card-icon"
          ><i class="fa-solid fa-rotate-left" aria-hidden="true"></i
        ></span>
        <strong>History</strong>
        <span>Undo and redo.</span>
      </div>
      <div class="docs-card">
        <span class="docs-card-icon"><i class="fa-solid fa-bold" aria-hidden="true"></i></span>
        <strong>Character formatting</strong>
        <span>Bold, italic, underline, subscript, superscript and clear formatting.</span>
      </div>
      <div class="docs-card">
        <span class="docs-card-icon"><i class="fa-solid fa-list-ul" aria-hidden="true"></i></span>
        <strong>Lists and links</strong>
        <span>Bulleted and numbered lists, plus link insertion.</span>
      </div>
      <div class="docs-card">
        <span class="docs-card-icon"
          ><i class="fa-solid fa-quote-left" aria-hidden="true"></i
        ></span>
        <strong>Citations</strong>
        <span>Linked superscript references and the generated references list.</span>
      </div>
    </div>
    <p>
      Lite defaults to a top toolbar. Set <code>mode: 'both'</code> or <code>'floating'</code> for
      selection controls.
    </p>
  </section>

  <section>
    <h2>Load the standalone build</h2>
    <CodeTabs
      label="Install method"
      :tabs="[
        { label: 'CDN', icon: 'cloud-arrow-down', code: cdnLite },
        { label: 'npm', icon: 'npm', code: npmLite },
        { label: 'Full bundle', icon: 'layer-group', code: variant },
      ]"
    />
    <div class="docs-callout is-info">
      <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
      <div>
        <strong>Size versus features</strong>
        <p>
          <code>variant: 'lite'</code> on the Full bundle shows the compact toolbar but does not
          reduce the download. Use the standalone entry when size matters.
        </p>
      </div>
    </div>
  </section>

  <section>
    <h2>Lite API</h2>
    <p>The standalone build exposes a focused subset of the Full API:</p>
    <pre><code>{{ api }}</code></pre>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Method</th>
            <th scope="col">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>getValue()</code></td>
            <td>Current HTML.</td>
          </tr>
          <tr>
            <td><code>getText()</code></td>
            <td>Plain text.</td>
          </tr>
          <tr>
            <td><code>setValue(html)</code></td>
            <td>Replace the content.</td>
          </tr>
          <tr>
            <td><code>focus()</code></td>
            <td>Move the caret into the editor.</td>
          </tr>
          <tr>
            <td><code>exec(command, value?)</code></td>
            <td>Run a formatting command.</td>
          </tr>
          <tr>
            <td><code>insertReference(number, text, url?)</code></td>
            <td>Insert a citation, as in the Full build.</td>
          </tr>
          <tr>
            <td><code>destroy()</code></td>
            <td>Remove the editor.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      Use the Full entry when you need tables, media, source view, fullscreen, math or the richer
      insertion methods.
    </p>
  </section>

  <section>
    <h2>Options</h2>
    <p>Lite accepts a subset of the Full options:</p>
    <p>
      <code>height</code>, <code>value</code>, <code>placeholder</code>, <code>theme</code>,
      <code>wordCount</code>, <code>mode</code>, <code>sanitize</code>, <code>autofocus</code>,
      <code>readonly</code>, <code>disabled</code>, <code>spellcheck</code>, <code>className</code>,
      <code>toolbar</code>, <code>floatingToolbar</code>, <code>disabledTools</code>,
      <code>resize</code>, <code>onChange</code> and <code>onReady</code>.
    </p>
    <pre><code>new VisualWeaverLite('#article', {
  mode: 'both',
  theme: 'auto',
  disabledTools: ['reference']
})</code></pre>
    <p>Toolbar entries Lite does not implement are ignored.</p>
  </section>
</template>
