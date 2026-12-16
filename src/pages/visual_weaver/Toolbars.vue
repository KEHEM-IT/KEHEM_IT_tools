<script setup lang="ts">
import CodeTabs from '@/components/visual_weaver/CodeTabs.vue'

const modes = `new VisualWeaver('#article', {
  mode: 'both',          // 'top' | 'floating' | 'both'
  floatingToolbar: ['bold', 'italic', 'link'],
  toolbar: [['undo', 'redo'], ['bold', 'italic'], ['link']]
})`

const disable = `new VisualWeaver('#article', {
  disabledTools: ['italic', 'undo', 'redo', 'table'],
  // Non-toolbar controls:
  resize: false,
  wordCount: false,
  objectControls: false
})`

const liteTools = `new VisualWeaverLite('#article', {
  disabledTools: ['reference', 'clear']
})`
</script>

<template>
  <header>
    <p class="docs-eyebrow">Guides</p>
    <h1>Toolbars &amp; modes</h1>
    <p class="docs-lead">
      Pick where the toolbar lives, decide which tools appear, and remove commands you do not want
      users to run.
    </p>
  </header>

  <section>
    <h2>Toolbar modes</h2>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Mode</th>
            <th scope="col">Behaviour</th>
            <th scope="col">Use it for</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>'top'</code></td>
            <td>A fixed toolbar above the editing area.</td>
            <td>Classic forms and full-page editors.</td>
          </tr>
          <tr>
            <td><code>'floating'</code></td>
            <td>A compact toolbar that appears when text is selected.</td>
            <td>Embedded comments, notes and inline editing.</td>
          </tr>
          <tr>
            <td><code>'both'</code></td>
            <td>Both toolbars, each with its own button list.</td>
            <td>Default. Top toolbar for structure, floating for quick formatting.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      The floating toolbar needs a non-empty selection inside the visual editor. If it never
      appears, confirm the mode is <code>'floating'</code> or <code>'both'</code> and that the
      selection is not collapsed.
    </p>
  </section>

  <section>
    <h2>Define your own layout</h2>
    <p>
      <code>toolbar</code> is an array of <strong>groups</strong> (each an array of button names);
      <code>floatingToolbar</code> is a flat array. Pass an empty array to hide a toolbar entirely.
    </p>
    <pre><code>{{ modes }}</code></pre>
    <div class="docs-callout is-info">
      <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
      <div>
        <strong>Layout is not a permission</strong>
        <p>
          Listing a button only controls what is rendered. To turn off the command and its keyboard
          shortcut as well, use <code>disabledTools</code>.
        </p>
      </div>
    </div>
  </section>

  <section>
    <h2>Default layouts</h2>
    <p>The Full editor starts with these groups in the top toolbar:</p>
    <pre><code>[['undo', 'redo'],
 ['style', 'font', 'fontsize', 'color'],
 ['bold', 'italic', 'underline', 'strikethrough', 'subscript', 'superscript', 'reference', 'clear'],
 ['align', 'ul', 'ol', 'indent', 'outdent'],
 ['link', 'image', 'video', 'table', 'hr'],
 ['blockquote', 'code'],
 ['codeview', 'fullscreen']]</code></pre>
    <p>and this floating toolbar:</p>
    <pre><code>['bold', 'italic', 'underline', 'strikethrough', 'link', 'reference', 'color', 'fontsize', 'style']</code></pre>
  </section>

  <section>
    <h2>Enable or disable tools</h2>
    <p>
      Set <code>disabledTools</code> when constructing an editor. Those tools disappear from both
      toolbars and their shortcuts and built-in actions stop responding. Everything else stays as it
      was.
    </p>
    <pre><code>{{ disable }}</code></pre>
    <p>
      These options are read per instance. To change the selection after mounting, save the HTML and
      recreate the editor with the new options.
    </p>
    <div class="docs-callout is-warn">
      <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
      <div>
        <strong>Not an HTML filter</strong>
        <p>
          Disabled tools do not strip existing content, pasted HTML or content set through
          <code>setValue()</code>. Validate and sanitize submitted HTML on your server.
        </p>
      </div>
    </div>
  </section>

  <section>
    <h2>Tool IDs</h2>
    <h3>Full build</h3>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Group</th>
            <th scope="col">IDs</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>History</td>
            <td><code>undo</code>, <code>redo</code></td>
          </tr>
          <tr>
            <td>Text style</td>
            <td>
              <code>style</code>, <code>font</code>, <code>fontsize</code>, <code>color</code>
            </td>
          </tr>
          <tr>
            <td>Character formatting</td>
            <td>
              <code>bold</code>, <code>italic</code>, <code>underline</code>,
              <code>strikethrough</code>, <code>subscript</code>, <code>superscript</code>,
              <code>reference</code>, <code>clear</code>
            </td>
          </tr>
          <tr>
            <td>Structure</td>
            <td>
              <code>align</code>, <code>ul</code>, <code>ol</code>, <code>indent</code>,
              <code>outdent</code>
            </td>
          </tr>
          <tr>
            <td>Insert</td>
            <td>
              <code>link</code>, <code>unlink</code>, <code>image</code>, <code>video</code>,
              <code>table</code>, <code>hr</code>
            </td>
          </tr>
          <tr>
            <td>Blocks</td>
            <td><code>blockquote</code>, <code>code</code></td>
          </tr>
          <tr>
            <td>Views</td>
            <td><code>codeview</code>, <code>fullscreen</code></td>
          </tr>
          <tr>
            <td>Optional</td>
            <td><code>math</code> (needs <code>math: true</code> and KaTeX), <code>help</code></td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3>Standalone Lite build</h3>
    <p>
      <code>undo</code>, <code>redo</code>, <code>bold</code>, <code>italic</code>,
      <code>underline</code>, <code>ul</code>, <code>ol</code>, <code>subscript</code>,
      <code>superscript</code>, <code>reference</code>, <code>link</code>, <code>clear</code>.
    </p>
    <pre><code>{{ liteTools }}</code></pre>
    <p>Lite ignores toolbar entries it does not implement.</p>
  </section>

  <section>
    <h2>Math preset IDs</h2>
    <p>
      The math row inserts one-click templates. Each preset can be switched off on its own with an
      ID of the form <code>math-&lt;id&gt;</code>:
    </p>
    <div class="docs-table-wrap">
      <table>
        <tbody>
          <tr>
            <td><code>math-fraction</code></td>
            <td><code>math-root</code></td>
            <td><code>math-nth-root</code></td>
            <td><code>math-power</code></td>
            <td><code>math-subscript</code></td>
            <td><code>math-sum</code></td>
          </tr>
          <tr>
            <td><code>math-integral</code></td>
            <td><code>math-limit</code></td>
            <td><code>math-matrix</code></td>
            <td><code>math-derivative</code></td>
            <td><code>math-partial</code></td>
            <td><code>math-absolute</code></td>
          </tr>
          <tr>
            <td><code>math-log</code></td>
            <td><code>math-vector</code></td>
            <td><code>math-product</code></td>
            <td><code>math-inequality</code></td>
            <td><code>math-pi</code></td>
            <td><code>math-infinity</code></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>For example: <code>disabledTools: ['math-fraction', 'math-matrix']</code>.</p>
  </section>

  <section>
    <h2>Keyboard shortcuts</h2>
    <p>Shortcuts follow the enabled tools. Disabling a tool also turns off its shortcut.</p>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Shortcut</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><kbd>Ctrl</kbd> / <kbd>Cmd</kbd> + <kbd>B</kbd></td>
            <td>Bold</td>
          </tr>
          <tr>
            <td><kbd>Ctrl</kbd> / <kbd>Cmd</kbd> + <kbd>I</kbd></td>
            <td>Italic</td>
          </tr>
          <tr>
            <td><kbd>Ctrl</kbd> / <kbd>Cmd</kbd> + <kbd>U</kbd></td>
            <td>Underline</td>
          </tr>
          <tr>
            <td><kbd>Ctrl</kbd> / <kbd>Cmd</kbd> + <kbd>K</kbd></td>
            <td>Insert link</td>
          </tr>
          <tr>
            <td><kbd>Ctrl</kbd> / <kbd>Cmd</kbd> + <kbd>Z</kbd></td>
            <td>Undo</td>
          </tr>
          <tr>
            <td><kbd>Ctrl</kbd> / <kbd>Cmd</kbd> + <kbd>Y</kbd></td>
            <td>Redo</td>
          </tr>
          <tr>
            <td><kbd>Tab</kbd> / <kbd>Shift</kbd> + <kbd>Tab</kbd></td>
            <td>Indent / outdent</td>
          </tr>
          <tr>
            <td><kbd>F2</kbd></td>
            <td>Edit values of a selected formula</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
