<script setup lang="ts">
const example = `const editor = new VisualWeaver('#article', {
  mode: 'both',
  theme: 'auto',
  height: 320,
  placeholder: 'Write something…',
  value: '<p>Start editing here.</p>',
  disabledTools: ['video', 'table'],
  wordCount: true,
  onChange(html, text) {
    console.log(html, text)
  }
})`
</script>

<template>
  <header>
    <p class="docs-eyebrow">Guides</p>
    <h1>Editor settings</h1>
    <p class="docs-lead">
      Every option with its default and behaviour. Options are per instance and are passed as the
      second constructor argument.
    </p>
  </header>

  <section>
    <h2>Common options</h2>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Option</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
            <th scope="col">Behaviour</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>mode</code></td>
            <td><code>'top' | 'floating' | 'both'</code></td>
            <td><code>'both'</code></td>
            <td>
              Where the toolbars appear. See
              <RouterLink :to="{ name: 'vw-toolbars' }">Toolbars &amp; modes</RouterLink>.
            </td>
          </tr>
          <tr>
            <td><code>height</code></td>
            <td><code>number | string</code></td>
            <td><code>300</code></td>
            <td>
              Minimum height of the editing area. Numbers are pixels; CSS lengths are accepted.
            </td>
          </tr>
          <tr>
            <td><code>minHeight</code>, <code>maxHeight</code></td>
            <td><code>number | string</code></td>
            <td>—</td>
            <td>Optional bounds for the editing area.</td>
          </tr>
          <tr>
            <td><code>value</code></td>
            <td><code>string</code></td>
            <td>Host content</td>
            <td>Initial HTML. Falls back to the textarea's content when present.</td>
          </tr>
          <tr>
            <td><code>placeholder</code></td>
            <td><code>string</code></td>
            <td>“Write something…”</td>
            <td>Shown while the editor is empty.</td>
          </tr>
          <tr>
            <td><code>theme</code></td>
            <td><code>'light' | 'dark' | 'auto'</code></td>
            <td><code>'light'</code></td>
            <td>Editor colour scheme. <code>'auto'</code> follows the system preference.</td>
          </tr>
          <tr>
            <td><code>variant</code></td>
            <td><code>'full' | 'lite'</code></td>
            <td><code>'full'</code></td>
            <td>
              Full toolbar or the compact essentials preset. Does not reduce the downloaded bundle.
            </td>
          </tr>
          <tr>
            <td><code>toolbar</code>, <code>floatingToolbar</code></td>
            <td><code>string[][]</code>, <code>string[]</code></td>
            <td>Built-in layouts</td>
            <td>
              Grouped button arrays for the top toolbar; a flat array for the floating toolbar.
            </td>
          </tr>
          <tr>
            <td><code>disabledTools</code></td>
            <td><code>string[]</code></td>
            <td><code>[]</code></td>
            <td>Tool IDs to remove, including their shortcuts.</td>
          </tr>
          <tr>
            <td><code>wordCount</code></td>
            <td><code>boolean</code></td>
            <td><code>true</code></td>
            <td>Show the word and character count footer.</td>
          </tr>
          <tr>
            <td><code>codeView</code></td>
            <td><code>boolean</code></td>
            <td><code>true</code></td>
            <td>Allow the HTML source-view toggle.</td>
          </tr>
          <tr>
            <td><code>fullscreen</code></td>
            <td><code>boolean</code></td>
            <td><code>true</code></td>
            <td>Allow the fullscreen toggle.</td>
          </tr>
          <tr>
            <td><code>resize</code></td>
            <td><code>boolean</code></td>
            <td><code>true</code></td>
            <td>Show the bottom grip to resize the editor height.</td>
          </tr>
          <tr>
            <td><code>objectControls</code></td>
            <td><code>boolean</code></td>
            <td><code>true</code></td>
            <td>Full build only. Contextual resize, delete and table controls.</td>
          </tr>
          <tr>
            <td><code>spellcheck</code></td>
            <td><code>boolean</code></td>
            <td><code>true</code></td>
            <td>Browser spell checking in the editing area.</td>
          </tr>
          <tr>
            <td><code>autofocus</code></td>
            <td><code>boolean</code></td>
            <td><code>false</code></td>
            <td>Move focus into the editor on initialization.</td>
          </tr>
          <tr>
            <td><code>readonly</code>, <code>disabled</code></td>
            <td><code>boolean</code></td>
            <td>—</td>
            <td>Turn off direct visual editing. Not a permissions control.</td>
          </tr>
          <tr>
            <td><code>sanitize</code></td>
            <td><code>boolean</code></td>
            <td><code>true</code></td>
            <td>Basic HTML filtering on paste and input. Not a security boundary.</td>
          </tr>
          <tr>
            <td><code>pasteHTML</code></td>
            <td><code>boolean</code></td>
            <td><code>true</code></td>
            <td>
              Custom rich-paste handling. <code>false</code> leaves paste to the browser; it does
              not force plain text.
            </td>
          </tr>
          <tr>
            <td><code>className</code></td>
            <td><code>string</code></td>
            <td>—</td>
            <td>Extra class added to the editor root.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <pre><code>{{ example }}</code></pre>
  </section>

  <section>
    <h2>Media and math options</h2>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Option</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
            <th scope="col">Behaviour</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>imageUploadUrl</code></td>
            <td><code>string</code></td>
            <td>—</td>
            <td>Endpoint that receives the image as <code>multipart/form-data</code>.</td>
          </tr>
          <tr>
            <td><code>imageUploadField</code></td>
            <td><code>string</code></td>
            <td><code>'file'</code></td>
            <td>Form field name used for the upload.</td>
          </tr>
          <tr>
            <td><code>tableRows</code>, <code>tableCols</code></td>
            <td><code>number</code></td>
            <td>—</td>
            <td>Initial row and column counts for the insert-table dialog.</td>
          </tr>
          <tr>
            <td><code>fontNames</code></td>
            <td><code>string[]</code></td>
            <td>Built-in list</td>
            <td>Replaces the Font menu entries. Mekholi is first in the default list.</td>
          </tr>
          <tr>
            <td><code>fontSizes</code></td>
            <td><code>string[]</code></td>
            <td>Built-in list</td>
            <td>Replaces the Font size menu entries.</td>
          </tr>
          <tr>
            <td><code>colors</code>, <code>backgroundColors</code></td>
            <td><code>string[]</code></td>
            <td>Built-in palettes</td>
            <td>Custom swatch lists for text colour and highlight.</td>
          </tr>
          <tr>
            <td><code>math</code></td>
            <td><code>boolean</code></td>
            <td><code>false</code></td>
            <td>Enables LaTeX formula authoring in the Full build. Requires KaTeX.</td>
          </tr>
          <tr>
            <td><code>mathRenderer</code></td>
            <td><code>MathRenderer</code></td>
            <td>Browser global</td>
            <td>Provide <code>katex.renderToString</code> when KaTeX is imported as a module.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      See <RouterLink :to="{ name: 'vw-media' }">Forms &amp; media</RouterLink> and
      <RouterLink :to="{ name: 'vw-math' }">Math formulas</RouterLink> for complete examples.
    </p>
  </section>

  <section>
    <h2>Callbacks</h2>
    <p>
      Callbacks can be passed at the top level of the options object or collected in a nested
      <code>callbacks</code> object.
    </p>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Callback</th>
            <th scope="col">Signature</th>
            <th scope="col">Fires when…</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>onChange</code></td>
            <td><code>(html, text, editor)</code></td>
            <td>The document content changes.</td>
          </tr>
          <tr>
            <td><code>onInput</code></td>
            <td><code>(html, text, editor)</code></td>
            <td>Input is received in the editing area.</td>
          </tr>
          <tr>
            <td><code>onFocus</code></td>
            <td><code>(editor)</code></td>
            <td>The editor gains focus.</td>
          </tr>
          <tr>
            <td><code>onBlur</code></td>
            <td><code>(editor)</code></td>
            <td>The editor loses focus.</td>
          </tr>
          <tr>
            <td><code>onReady</code></td>
            <td><code>(editor)</code></td>
            <td>The instance finished initializing.</td>
          </tr>
          <tr>
            <td><code>onSelectionChange</code></td>
            <td><code>(editor)</code></td>
            <td>The selection inside the editor changes.</td>
          </tr>
          <tr>
            <td><code>onFullscreen</code></td>
            <td><code>(isFullscreen, editor)</code></td>
            <td>Fullscreen is entered or left.</td>
          </tr>
          <tr>
            <td><code>onLinkInsert</code></td>
            <td><code>(url, text, editor)</code></td>
            <td>A link is inserted.</td>
          </tr>
          <tr>
            <td><code>onVideoInsert</code></td>
            <td><code>(url, editor)</code></td>
            <td>A video embed is inserted.</td>
          </tr>
          <tr>
            <td><code>onImageUpload</code></td>
            <td><code>(file, editor)</code></td>
            <td>An image upload starts. Return the URL.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      <code>onImageUpload</code> takes precedence over <code>imageUploadUrl</code> and may return a
      string or a promise. <code>onImageUploadHandler</code> is accepted as an alias.
    </p>
  </section>

  <section>
    <h2>Fonts and colours</h2>
    <p>
      <strong>Fonts:</strong> Mekholi is the first entry in the Full editor's default Font menu. The
      editor loads the web font from the supplied WOFF2 URL when that option is used. The font is a
      menu option, not the default for all text.
    </p>
    <p>
      <strong>Colours:</strong> hover or focus a swatch in the Colour menu to see its name and hex
      value. Both the text and highlight palettes include popular colours and pastels. Provide
      <code>colors</code> and <code>backgroundColors</code> to supply your own.
    </p>
  </section>

  <section>
    <h2>Changing options later</h2>
    <p>
      Toolbar and tool options are applied at construction. To change them after mounting, read the
      HTML, destroy the instance and create a new one:
    </p>
    <pre><code>const html = editor.getValue()
editor.destroy()
const next = new VisualWeaver('#article', { value: html, mode: 'top' })</code></pre>
    <p>
      <code>setOptions()</code> exists for live updates to a subset of options, and
      <code>enable()</code>, <code>disable()</code> and <code>setReadonly()</code> toggle editing
      without recreating the instance. See
      <RouterLink :to="{ name: 'vw-api' }">Methods &amp; events</RouterLink>.
    </p>
  </section>
</template>
