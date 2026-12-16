<script setup lang="ts">
import { RouterLink } from 'vue-router'
import CodeTabs from '@/components/docs/CodeTabs.vue'
import InstallCommand from '@/components/docs/InstallCommand.vue'
import PlaygroundStage from '@/components/visual_weaver/PlaygroundStage.vue'

const basic = [
  {
    label: 'npm',
    icon: 'npm',
    code: `npm install visual-weaver`,
  },
  {
    label: 'CDN',
    icon: 'cloud-arrow-down',
    code: `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/KEHEM-IT/Visual-Weaver@v1.3.3/cdn/visual-weaver.css">
<script src="https://cdn.jsdelivr.net/gh/KEHEM-IT/Visual-Weaver@v1.3.3/cdn/visual-weaver.umd.js"><\\/script>`,
  },
]

const mount = [
  {
    label: 'ESM',
    icon: 'js',
    code: `import VisualWeaver from 'visual-weaver'
import 'visual-weaver/style.css'

const editor = new VisualWeaver('#article', {
  mode: 'both',
  placeholder: 'Write an article…'
})`,
  },
  {
    label: 'Global',
    icon: 'globe',
    code: `const editor = new VisualWeaver('#article', {
  mode: 'both',
  placeholder: 'Write an article…'
})`,
  },
]
</script>

<template>
  <section class="docs-hero" data-ke-island data-ke-toc-skip>
    <p class="docs-hero-badge">Open source · MIT licensed</p>
    <h1>Rich text. <span class="docs-hero-grad">Made simple.</span></h1>
    <p class="docs-lead">
      A customizable rich-text editor for JavaScript and TypeScript apps. Give it an element, choose
      which tools to show, and read the result back as HTML — with
      <strong>zero runtime dependencies</strong>.
    </p>
    <div class="docs-hero-actions">
      <RouterLink class="ke-btn ke-btn-primary" :to="{ name: 'vw-quick-start' }">
        Quick start
        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </RouterLink>
      <RouterLink class="ke-btn" :to="{ name: 'vw-playground' }">
        <i class="fa-solid fa-sliders" aria-hidden="true"></i>
        Editor settings
      </RouterLink>
      <a
        class="ke-btn ke-btn-quiet"
        href="https://github.com/KEHEM-IT/Visual-Weaver"
        target="_blank"
        rel="noreferrer"
      >
        <i class="fa-brands fa-github" aria-hidden="true"></i>
        GitHub
      </a>
    </div>
    <InstallCommand command="npm install visual-weaver" />
  </section>

  <PlaygroundStage />

  <section>
    <h2>What you get</h2>
    <div class="ke-cards">
      <div class="ke-card">
        <span class="ke-card-icon"><i class="fa-solid fa-toolbox" aria-hidden="true"></i></span>
        <strong>Two toolbars</strong>
        <span
          >A classic toolbar above the content, a compact toolbar that follows the selection, or
          both.</span
        >
      </div>
      <div class="ke-card">
        <span class="ke-card-icon"><i class="fa-solid fa-code" aria-hidden="true"></i></span>
        <strong>HTML in, HTML out</strong>
        <span
          >Initial content is passed in as HTML and the current document is read back with
          <code>getValue()</code>.</span
        >
      </div>
      <div class="ke-card">
        <span class="ke-card-icon"><i class="fa-solid fa-cube" aria-hidden="true"></i></span>
        <strong>Zero dependencies</strong>
        <span
          >Plain TypeScript, CSS and inline SVG icons. KaTeX is optional and only loaded when math
          is enabled.</span
        >
      </div>
      <div class="ke-card">
        <span class="ke-card-icon"><i class="fa-solid fa-table-cells" aria-hidden="true"></i></span>
        <strong>Media and tables</strong>
        <span
          >Resizable images, video embeds with previews, tables with row and column controls and
          image captions.</span
        >
      </div>
      <div class="ke-card">
        <span class="ke-card-icon"
          ><i class="fa-solid fa-square-root-variable" aria-hidden="true"></i
        ></span>
        <strong>Optional math</strong>
        <span
          >LaTeX formulas rendered through KaTeX and saved as native MathML with the source kept as
          an annotation.</span
        >
      </div>
      <div class="ke-card">
        <span class="ke-card-icon"
          ><i class="fa-solid fa-brackets-curly" aria-hidden="true"></i
        ></span>
        <strong>Typed API</strong>
        <span
          >TypeScript declarations ship with the package, including the option and event
          names.</span
        >
      </div>
    </div>
  </section>

  <section>
    <h2>How it works</h2>
    <p>
      Visual Weaver wraps a <code>contenteditable</code> surface. Formatting commands run through
      the browser's native editing APIs, and the editor adds the toolbars, dialogs, object handles
      and keyboard shortcuts around them.
    </p>
    <ul>
      <li>Pass a <strong>CSS selector or an element</strong> as the first constructor argument.</li>
      <li>
        If the target is a <code>&lt;textarea&gt;</code>, the editor keeps the original field in
        sync so a normal form submission still works.
      </li>
      <li>
        Options are <strong>per instance</strong>. Two editors on one page can have different
        toolbars and heights.
      </li>
      <li>
        Construct the editor in the browser. During server rendering, create it after the component
        has mounted.
      </li>
    </ul>
  </section>

  <section>
    <h2>Install</h2>
    <CodeTabs :tabs="basic" label="Install method" />
    <p>
      The CDN links are pinned to a release tag. Keep the stylesheet and the script on the
      <strong>same tag</strong> so classes and markup agree.
    </p>
  </section>

  <section>
    <h2>Mount an editor</h2>
    <CodeTabs :tabs="mount" label="Module system" />
    <p>
      <code>editor.getValue()</code> returns the current HTML, <code>getText()</code> returns plain
      text and <code>setValue(html)</code> replaces the content.
    </p>
    <div class="ke-callout is-info">
      <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
      <div>
        <strong>Next step</strong>
        <p>
          Follow the <RouterLink :to="{ name: 'vw-quick-start' }">quick start</RouterLink> to mount
          an editor on a page, or open the
          <RouterLink :to="{ name: 'vw-playground' }">playground</RouterLink> to try every option
          without writing code.
        </p>
      </div>
    </div>
  </section>

  <section>
    <h2>Full or Lite?</h2>
    <p>
      Both builds share the same constructor pattern. Choose the Full build when you need rich
      formatting, tables, media, source view or math. Choose Lite for a much smaller download.
    </p>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Build</th>
            <th scope="col">Choose it when you need…</th>
            <th scope="col">Imports</th>
            <th scope="col">CDN size</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Full</strong></td>
            <td>
              Rich formatting, resizable tables and media, HTML source view, citations, or optional
              math formulas.
            </td>
            <td><code>visual-weaver</code> and <code>visual-weaver/style.css</code></td>
            <td>≈ 82 kB JS + 22 kB CSS</td>
          </tr>
          <tr>
            <td><strong>Lite</strong></td>
            <td>Everyday formatting, lists, links, subscript, superscript and citations.</td>
            <td><code>visual-weaver/lite</code> and <code>visual-weaver/lite.css</code></td>
            <td>≈ 23 kB JS + 5 kB CSS</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      The Full bundle also accepts <code>variant: 'lite'</code> to show the compact toolbar, but
      that does not shrink the download. For the smaller asset, load the standalone build described
      in the <RouterLink :to="{ name: 'vw-lite' }">Lite guide</RouterLink>.
    </p>
  </section>

  <section>
    <h2>Project information</h2>
    <div class="docs-table-wrap">
      <table>
        <tbody>
          <tr>
            <td><strong>Current release</strong></td>
            <td><code>1.3.3</code></td>
          </tr>
          <tr>
            <td><strong>License</strong></td>
            <td>MIT</td>
          </tr>
          <tr>
            <td><strong>Runtime dependencies</strong></td>
            <td>None. KaTeX is optional and only needed for math.</td>
          </tr>
          <tr>
            <td><strong>TypeScript</strong></td>
            <td>Declarations included in the package</td>
          </tr>
          <tr>
            <td><strong>Source</strong></td>
            <td>
              <a href="https://github.com/KEHEM-IT/Visual-Weaver" target="_blank" rel="noreferrer"
                >github.com/KEHEM-IT/Visual-Weaver</a
              >
            </td>
          </tr>
          <tr>
            <td><strong>Changes</strong></td>
            <td><RouterLink :to="{ name: 'vw-changelog' }">Changelog</RouterLink></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
