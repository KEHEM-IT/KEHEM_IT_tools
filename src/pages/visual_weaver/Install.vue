<script setup lang="ts">
import CodeTabs from '@/components/visual_weaver/CodeTabs.vue'
import { RouterLink } from 'vue-router'

const install = [
  {
    label: 'npm',
    icon: 'npm',
    code: `npm install visual-weaver`,
  },
  {
    label: 'pnpm',
    icon: 'box',
    code: `pnpm add visual-weaver`,
  },
  {
    label: 'yarn',
    icon: 'box',
    code: `yarn add visual-weaver`,
  },
  {
    label: 'Math extra',
    icon: 'square-root-variable',
    code: `npm install visual-weaver katex@0.16.33`,
  },
]

const cdn = `<!-- Stylesheet first, script after the element you want to enhance -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/KEHEM-IT/Visual-Weaver@v1.3.3/cdn/visual-weaver.css">

<textarea id="article" name="article"></textarea>

<script src="https://cdn.jsdelivr.net/gh/KEHEM-IT/Visual-Weaver@v1.3.3/cdn/visual-weaver.umd.js"><\/script>
<script>
  const editor = new VisualWeaver('#article', { mode: 'both' })
<\/script>`

const cdnLite = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/KEHEM-IT/Visual-Weaver@v1.3.3/cdn/visual-weaver-lite.css">
<textarea id="article" name="article"></textarea>
<script src="https://cdn.jsdelivr.net/gh/KEHEM-IT/Visual-Weaver@v1.3.3/cdn/visual-weaver-lite.umd.js"><\/script>
<script>new VisualWeaverLite('#article')<\/script>`

const esm = `import VisualWeaver from 'visual-weaver'
import type { VisualWeaverOptions } from 'visual-weaver'
import 'visual-weaver/style.css'

const options: VisualWeaverOptions = { mode: 'both', height: 320 }
const editor = new VisualWeaver('#article', options)`

const cjs = `const { VisualWeaver } = require('visual-weaver')
require('visual-weaver/style.css')

const editor = new VisualWeaver('#article', { mode: 'top' })`

const liteEsm = `import VisualWeaverLite from 'visual-weaver/lite'
import 'visual-weaver/lite.css'

const editor = new VisualWeaverLite('#article', { mode: 'both' })`

const selfHost = `# from the repository root, copy the two built assets
cp dist/visual-weaver.css  public/vendor/visual-weaver.css
cp dist/visual-weaver.umd.js public/vendor/visual-weaver.umd.js`
</script>

<template>
  <header>
    <p class="docs-eyebrow">Getting started</p>
    <h1>Installation</h1>
    <p class="docs-lead">
      Install from npm in a bundled project, or link the browser bundle from jsDelivr. Both paths
      use the same options and methods.
    </p>
  </header>

  <section>
    <h2>Install the package</h2>
    <CodeTabs :tabs="install" label="Package manager" />
    <p>
      The package ships ES modules, CommonJS and TypeScript declarations. Import the stylesheet once
      in your app entry, not in every component.
    </p>
  </section>

  <section>
    <h2>Import with a bundler</h2>
    <CodeTabs
      label="Module system"
      :tabs="[
        { label: 'ES module', icon: 'js', code: esm },
        { label: 'CommonJS', icon: 'terminal', code: cjs },
        { label: 'Lite', icon: 'feather', code: liteEsm },
      ]"
    />
  </section>

  <section>
    <h2>Install from a CDN</h2>
    <p>
      The browser bundle exposes <code>VisualWeaver</code> globally. Load the stylesheet in the head
      and the script after the element it should enhance.
    </p>
    <pre><code>{{ cdn }}</code></pre>
    <p>
      Swap in the Lite assets to load the smaller build under the
      <code>VisualWeaverLite</code> global:
    </p>
    <pre><code>{{ cdnLite }}</code></pre>
    <div class="docs-callout is-warn">
      <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
      <div>
        <strong>Match the versions</strong>
        <p>
          The stylesheet and the script must come from the same release tag. Mixing two tags can
          produce markup without the matching rules. To upgrade, change both URLs together.
        </p>
      </div>
    </div>
  </section>

  <section>
    <h2>Self-host the assets</h2>
    <p>
      Download the matching files and serve them from your own origin. The built files also live in
      the repository under <code>cdn/</code>.
    </p>
    <pre><code>{{ selfHost }}</code></pre>
    <p>
      Then point the two <code>&lt;link&gt;</code> and <code>&lt;script&gt;</code> tags (or your
      imports) at those paths.
    </p>
  </section>

  <section>
    <h2>Requirements</h2>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Target</th>
            <th scope="col">Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Node.js (build only)</td>
            <td>Version 16 or newer</td>
          </tr>
          <tr>
            <td>Browser</td>
            <td>
              A modern browser with <code>contenteditable</code> and
              <code>execCommand</code> support
            </td>
          </tr>
          <tr>
            <td>Math (optional)</td>
            <td>KaTeX <code>0.16.33</code></td>
          </tr>
          <tr>
            <td>Server rendering</td>
            <td>Construct the editor after client mount</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      Ready for code? Continue to the
      <RouterLink :to="{ name: 'vw-quick-start' }">quick start</RouterLink>.
    </p>
  </section>
</template>
