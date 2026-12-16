<script setup lang="ts">
const methods = `const editor = new VisualWeaver('#article')

editor.getValue()                 // 'string' — current HTML
editor.getText()                  // 'string' — plain text
editor.setValue('<p>New</p>')     // replace content, returns the instance
editor.focus()
editor.blur()
editor.isEmpty()                  // boolean
editor.wordCount()                // { words, chars, charsNoSpace }
editor.destroy()                  // remove the editor and its listeners`

const insert = `editor.insertHTML('<p>Hello</p>')
editor.insertLink('https://example.com', 'Example')
editor.insertImage('https://example.com/photo.png', 'Alt text', 'Optional caption')
editor.insertVideo('https://www.youtube.com/watch?v=…')
editor.insertTable(3, 3, true)      // rows, columns, header row`

const events = `const onChange = (html, text) => {
  document.querySelector('#preview-source').textContent = html
}

editor.on('change', onChange)

// During cleanup
editor.off('change', onChange)
editor.destroy()`

const multiple = `// Initialize every element matching a selector
const editors = VisualWeaver.initAll('.rich-text', { mode: 'top' })

// Or a single instance without the constructor
const one = VisualWeaver.create('#article', { mode: 'both' })

// Convenience alias for initAll
const also = VisualWeaver.init('.rich-text')`

const selection = `const selection = editor.getSelection()
// { range, node, offset, text, isCollapsed }

editor.saveSelection()    // remember the current range
editor.restoreSelection() // put it back, e.g. after a dialog`

const commands = `editor.exec('bold')
editor.exec('formatBlock', '<h2>')
editor.execCommand('italic')
editor.toggleCodeView()
editor.toggleFullscreen()
editor.setReadonly(true)
editor.enable()
editor.disable()
editor.setOptions({ placeholder: 'Add a summary…' })`
</script>

<template>
  <header>
    <p class="docs-eyebrow">Guides</p>
    <h1>Methods &amp; events</h1>
    <p class="docs-lead">
      The instance API for reading content, inserting objects, listening for changes and cleaning
      up.
    </p>
  </header>

  <section>
    <h2>Read and write</h2>
    <pre><code>{{ methods }}</code></pre>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Method</th>
            <th scope="col">Returns</th>
            <th scope="col">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>getValue()</code></td>
            <td><code>string</code></td>
            <td>Current HTML.</td>
          </tr>
          <tr>
            <td><code>getText()</code></td>
            <td><code>string</code></td>
            <td>Current content as plain text.</td>
          </tr>
          <tr>
            <td><code>setValue(html)</code></td>
            <td><code>this</code></td>
            <td>Replace the document, for example when loading a saved draft.</td>
          </tr>
          <tr>
            <td><code>code(html?)</code></td>
            <td><code>string | this</code></td>
            <td>Read the source, or set it.</td>
          </tr>
          <tr>
            <td><code>isEmpty()</code></td>
            <td><code>boolean</code></td>
            <td>Whether the document has no content.</td>
          </tr>
          <tr>
            <td><code>wordCount()</code></td>
            <td><code>{ words, chars, charsNoSpace }</code></td>
            <td>Counts for the current content.</td>
          </tr>
          <tr>
            <td><code>focus()</code> / <code>blur()</code></td>
            <td><code>this</code></td>
            <td>Move focus in or out of the editing area.</td>
          </tr>
          <tr>
            <td><code>destroy()</code></td>
            <td><code>void</code></td>
            <td>Remove the editor, its listeners and its markup.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <section>
    <h2>Insert content</h2>
    <pre><code>{{ insert }}</code></pre>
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
            <td><code>insertHTML(html)</code></td>
            <td>Insert HTML at the caret.</td>
          </tr>
          <tr>
            <td><code>insertLink(url, text?, targetBlank?)</code></td>
            <td>Wraps the selection or inserts a link with the given text.</td>
          </tr>
          <tr>
            <td><code>insertImage(url, alt?, caption?)</code></td>
            <td>Alt text is for accessibility; the caption is optional.</td>
          </tr>
          <tr>
            <td><code>insertVideo(url)</code></td>
            <td>Accepts public YouTube, Vimeo or Facebook URLs.</td>
          </tr>
          <tr>
            <td><code>insertTable(rows?, cols?, header?)</code></td>
            <td>Defaults to 3 × 3 with a header row.</td>
          </tr>
          <tr>
            <td><code>insertReference(number, text, url?)</code></td>
            <td>
              Returns <code>null</code> on success or an error message. See
              <RouterLink :to="{ name: 'vw-citations' }">Citations</RouterLink>.
            </td>
          </tr>
          <tr>
            <td><code>insertMath(latex, display?)</code></td>
            <td>
              Full build with math enabled. Returns <code>null</code> on success or an error
              message. See <RouterLink :to="{ name: 'vw-math' }">Math formulas</RouterLink>.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <section>
    <h2>Events</h2>
    <p>
      Use <code>on(event, handler)</code> and <code>off(event, handler)</code> to subscribe and
      unsubscribe. The same events are available as callbacks in the constructor options.
    </p>
    <pre><code>{{ events }}</code></pre>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Event</th>
            <th scope="col">Handler arguments</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>change</code></td>
            <td><code>(html, text, editor)</code></td>
          </tr>
          <tr>
            <td><code>input</code></td>
            <td><code>(html, text, editor)</code></td>
          </tr>
          <tr>
            <td><code>focus</code>, <code>blur</code></td>
            <td><code>(editor)</code></td>
          </tr>
          <tr>
            <td><code>ready</code></td>
            <td><code>(editor)</code></td>
          </tr>
          <tr>
            <td><code>selectionChange</code></td>
            <td><code>(editor)</code></td>
          </tr>
          <tr>
            <td><code>fullscreen</code></td>
            <td><code>(isFullscreen, editor)</code></td>
          </tr>
          <tr>
            <td><code>linkInsert</code></td>
            <td><code>(url, text, editor)</code></td>
          </tr>
          <tr>
            <td><code>videoInsert</code></td>
            <td><code>(url, editor)</code></td>
          </tr>
          <tr>
            <td><code>imageUpload</code></td>
            <td><code>(file, editor)</code></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <section>
    <h2>Commands and state</h2>
    <pre><code>{{ commands }}</code></pre>
    <p>
      <code>exec(name, value?)</code> runs a formatting command and returns whether it succeeded.
      <code>execCommand(name, value?)</code> exposes the underlying browser command. Accepted
      command names include <code>bold</code>, <code>italic</code>, <code>underline</code>,
      <code>strikeThrough</code>, <code>subscript</code>, <code>superscript</code>,
      <code>removeFormat</code>, <code>justifyLeft</code>, <code>justifyCenter</code>,
      <code>justifyRight</code>, <code>insertUnorderedList</code>, <code>insertOrderedList</code>,
      <code>indent</code>, <code>outdent</code>, <code>insertHorizontalRule</code>,
      <code>formatBlock</code>, <code>fontName</code>, <code>fontSize</code>,
      <code>foreColor</code>, <code>hiliteColor</code> and <code>unlink</code>.
    </p>
  </section>

  <section>
    <h2>Selection helpers</h2>
    <pre><code>{{ selection }}</code></pre>
    <p>
      Useful when a dialog or an async upload steals focus and you need to return the caret to where
      the user was working.
    </p>
  </section>

  <section>
    <h2>Static helpers</h2>
    <pre><code>{{ multiple }}</code></pre>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Static method</th>
            <th scope="col">Returns</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>VisualWeaver.create(target, options?)</code></td>
            <td>A single instance.</td>
          </tr>
          <tr>
            <td><code>VisualWeaver.initAll(selector?, options?)</code></td>
            <td>An array of instances for every matching element.</td>
          </tr>
          <tr>
            <td><code>VisualWeaver.init(selector, options?)</code></td>
            <td>Alias of <code>initAll</code>.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <section>
    <h2>Named exports</h2>
    <p>Alongside the default export, the package exposes a few helpers and defaults:</p>
    <pre><code>import {
  VisualWeaver,
  icons,
  getIcon,
  DEFAULT_TOOLBAR,
  FLOATING_TOOLBAR,
  LITE_TOOLBAR,
  LITE_FLOATING_TOOLBAR,
  FONT_NAMES,
  FONT_SIZES,
  DEFAULT_COLORS
} from 'visual-weaver'</code></pre>
    <p>
      The toolbar constants are the default layouts, and <code>FONT_NAMES</code>,
      <code>FONT_SIZES</code> and <code>DEFAULT_COLORS</code> are the built-in menu contents.
    </p>
  </section>

  <section>
    <h2>TypeScript</h2>
    <p>Declarations are bundled. The exported types include:</p>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Type</th>
            <th scope="col">Covers</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>VisualWeaverOptions</code></td>
            <td>Every constructor option.</td>
          </tr>
          <tr>
            <td><code>VisualWeaverCallbacks</code></td>
            <td>The callback signatures.</td>
          </tr>
          <tr>
            <td><code>ToolbarMode</code></td>
            <td><code>'top' | 'floating' | 'both'</code></td>
          </tr>
          <tr>
            <td><code>EditorVariant</code></td>
            <td><code>'full' | 'lite'</code></td>
          </tr>
          <tr>
            <td><code>EditorEventName</code></td>
            <td>The event names accepted by <code>on()</code>.</td>
          </tr>
          <tr>
            <td><code>ToolbarButtonName</code></td>
            <td>Known tool IDs.</td>
          </tr>
          <tr>
            <td><code>EditorSelection</code></td>
            <td>The object returned by <code>getSelection()</code>.</td>
          </tr>
          <tr>
            <td><code>MathRenderer</code></td>
            <td>The renderer signature for <code>mathRenderer</code>.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
