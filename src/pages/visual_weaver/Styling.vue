<script setup lang="ts">
const vars = `.visual-weaver {
  --visual-weaver-height: 320px;
  --visual-weaver-caption-color: #555;
  --visual-weaver-caption-size: 0.85rem;
  --visual-weaver-caption-align: left;
}`

const theming = `/* Force the light or dark tokens inside a region */
.my-page .visual-weaver[data-theme='light'] {
  --visual-weaver-bg: #ffffff;
}

/* Follow the operating system */
const editor = new VisualWeaver('#article', { theme: 'auto' })`

const classes = `.visual-weaver                 /* editor root */
.visual-weaver-lite            /* standalone Lite root */
.visual-weaver-image-caption   /* saved image captions */
.visual-weaver-references      /* generated references section */`

const scope = `/* Ship the dark theme inside your own class instead of the class list */
import 'visual-weaver/style.css'
import 'visual-weaver/dist/visual-weaver.css'`
</script>

<template>
  <header>
    <p class="docs-eyebrow">Builds</p>
    <h1>Styling &amp; theming</h1>
    <p class="docs-lead">
      The editor ships as a plain stylesheet with CSS variables. Recolour it, override the layout,
      or scope it to a theme attribute.
    </p>
  </header>

  <section>
    <h2>How the CSS is delivered</h2>
    <p>
      Every class the editor renders is prefixed with <code>visual-weaver</code>, so the stylesheet
      can sit alongside your own CSS without collisions. Load it once, from the package or from the
      CDN:
    </p>
    <pre><code>import 'visual-weaver/style.css'

/* or, from the CDN */
&lt;link rel="stylesheet"
      href="https://cdn.jsdelivr.net/gh/KEHEM-IT/Visual-Weaver@v1.3.3/cdn/visual-weaver.css"&gt;</code></pre>
  </section>

  <section>
    <h2>Themes</h2>
    <p>
      Set <code>theme</code> to <code>'light'</code>, <code>'dark'</code> or <code>'auto'</code>.
      The choice is written to the root element as a <code>data-theme</code> attribute, so you can
      target it from your own CSS.
    </p>
    <pre><code>{{ theming }}</code></pre>
    <div class="docs-callout is-tip">
      <i class="fa-solid fa-lightbulb" aria-hidden="true"></i>
      <div>
        <strong>One page, two themes</strong>
        <p>
          Because the theme lives on the element, a light editor and a dark editor can share a page
          without a global stylesheet switch.
        </p>
      </div>
    </div>
  </section>

  <section>
    <h2>CSS variables</h2>
    <p>
      Override the variables on <code>.visual-weaver</code> — or on any ancestor — to restyle the
      editor without touching the shipped stylesheet.
    </p>
    <pre><code>{{ vars }}</code></pre>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Variable</th>
            <th scope="col">Controls</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>--visual-weaver-height</code></td>
            <td>Editing-area height, set from the <code>height</code> option.</td>
          </tr>
          <tr>
            <td><code>--visual-weaver-caption-color</code></td>
            <td>Colour of saved image captions.</td>
          </tr>
          <tr>
            <td><code>--visual-weaver-caption-size</code></td>
            <td>Font size of saved image captions.</td>
          </tr>
          <tr>
            <td><code>--visual-weaver-caption-align</code></td>
            <td>Text alignment of saved image captions.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <section>
    <h2>Class reference</h2>
    <p>These class names are stable and safe to target from your own CSS:</p>
    <pre><code>{{ classes }}</code></pre>
    <p>
      Captions are rendered with <code>.visual-weaver-image-caption</code>, so a single rule styles
      both new and previously saved captions.
    </p>
  </section>

  <section>
    <h2>Layout tips</h2>
    <ul>
      <li>
        The editor fills the width of its container. Give the host an explicit width or place it in
        a grid or flex column.
      </li>
      <li><code>height</code> sets a minimum; the content grows as it is typed.</li>
      <li>
        Fullscreen mode takes over the viewport, so avoid placing the editor inside a transformed
        ancestor if you rely on it.
      </li>
      <li>
        The <code>className</code> option adds your own class to the editor root for scoped
        overrides.
      </li>
    </ul>
    <pre><code>{{ scope }}</code></pre>
  </section>

  <section>
    <h2>Accessibility</h2>
    <ul>
      <li>
        Toolbar buttons carry <code>aria-label</code> and <code>title</code> text from the tool
        definitions.
      </li>
      <li>Supply <code>alt</code> text for every image — the image dialog asks for it.</li>
      <li>Colour swatches announce their name and hex value on hover and keyboard focus.</li>
      <li>Focus states are visible on toolbar buttons, dialogs and resize handles.</li>
    </ul>
  </section>
</template>
