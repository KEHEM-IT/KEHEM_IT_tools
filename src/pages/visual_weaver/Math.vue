<script setup lang="ts">
import CodeTabs from '@/components/visual_weaver/CodeTabs.vue'

const cdnMath = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/KEHEM-IT/Visual-Weaver@v1.3.3/cdn/visual-weaver.css">
<textarea id="editor"></textarea>

<!-- KaTeX must load before the editor when mathRenderer is not supplied -->
<script src="https://cdn.jsdelivr.net/npm/katex@0.16.33/dist/katex.min.js"><\/script>
<script src="https://cdn.jsdelivr.net/gh/KEHEM-IT/Visual-Weaver@v1.3.3/cdn/visual-weaver.umd.js"><\/script>
<script>
  const editor = new VisualWeaver('#editor', { math: true })
<\/script>`

const npmMath = `import VisualWeaver from 'visual-weaver'
import 'visual-weaver/style.css'
import katex from 'katex'

const editor = new VisualWeaver('#editor', {
  math: true,
  mathRenderer: katex.renderToString
})`

const apiMath = `const error = editor.insertMath(
  String.raw\`\\frac{\\partial f}{\\partial x} = \\sum_{k=1}^{n} \\sqrt{x_k}\`,
  true, // display on its own line
)
if (error) console.error(error)`

const latex = `\\frac{\\partial f}{\\partial x} = \\sum_{k=1}^{n} \\sqrt{x_k}

\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}

\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}`
</script>

<template>
  <header>
    <p class="docs-eyebrow">Guides</p>
    <h1>Math formulas</h1>
    <p class="docs-lead">
      Optional LaTeX authoring in the Full build. Formulas are rendered with KaTeX while editing and
      saved as native MathML, so published pages do not need KaTeX to display them.
    </p>
  </header>

  <section>
    <h2>Enable math</h2>
    <p>
      The math tool is off by default. Set <code>math: true</code> and make KaTeX available — either
      as a browser global or through <code>mathRenderer</code>. Visual Weaver does not bundle KaTeX
      and does not need KaTeX's stylesheet, because the saved output is MathML.
    </p>
    <CodeTabs
      label="Setup"
      :tabs="[
        { label: 'CDN', icon: 'cloud-arrow-down', code: cdnMath },
        { label: 'npm', icon: 'npm', code: npmMath },
      ]"
    />
    <div class="docs-callout is-info">
      <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
      <div>
        <strong>Try it first</strong>
        <p>
          Open the <RouterLink :to="{ name: 'vw-playground' }">playground</RouterLink>, choose the
          Full build and turn on <em>Math formulas</em>.
        </p>
      </div>
    </div>
  </section>

  <section>
    <h2>One-click templates</h2>
    <p>
      With the top toolbar visible, the <strong>Σ</strong> row holds direct-insert tools: fractions,
      roots, powers, subscripts, sums, integrals, limits, matrices, π and ∞. Click one to insert a
      rendered formula at the caret without opening a dialog.
    </p>
    <p>
      Leave the <strong>A</strong> and <strong>B</strong> fields blank to use the template defaults,
      or select a simple expression in the editor to use it as A. Enter <strong>A = 3</strong> and
      <strong>B = 7</strong>, then click <strong>Insert fraction</strong>, for a custom fraction.
    </p>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">What B means</th>
            <th scope="col">Template</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Exponent</td>
            <td><code>power</code>, <code>nth-root</code></td>
          </tr>
          <tr>
            <td>Upper bound</td>
            <td><code>sum</code>, <code>product</code></td>
          </tr>
          <tr>
            <td>Target value</td>
            <td><code>limit</code></td>
          </tr>
          <tr>
            <td>Second cell</td>
            <td><code>matrix</code> — use the LaTeX dialog for every cell</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      The editor renders notation; it does not evaluate expressions numerically. Hide an individual
      preset with its ID, for example <code>disabledTools: ['math-fraction', 'math-matrix']</code>.
    </p>
  </section>

  <section>
    <h2>Custom LaTeX</h2>
    <p>
      Open <strong>Insert math formula</strong> (Σ), type one LaTeX expression without surrounding
      dollar signs, and check the live preview. Choose <strong>Display on its own line</strong> for
      larger expressions.
    </p>
    <pre><code>{{ latex }}</code></pre>
    <div class="docs-callout is-tip">
      <i class="fa-solid fa-lightbulb" aria-hidden="true"></i>
      <div>
        <strong>Live updates</strong>
        <p>
          Valid LaTeX updates the document as you type. <strong>Done</strong> only closes the panel.
          Invalid LaTeX leaves the last valid equation unchanged.
        </p>
      </div>
    </div>
    <p>
      With a custom toolbar, include <code>math</code> in <code>toolbar</code> or
      <code>floatingToolbar</code>. Keep it hidden with <code>disabledTools: ['math']</code>. The
      standalone Lite build has no formula authoring.
    </p>
    <pre><code>{{ apiMath }}</code></pre>
  </section>

  <section>
    <h2>Edit or style a formula</h2>
    <ol>
      <li>Click or tap an inserted equation to select it.</li>
      <li>
        Choose <strong>Σ Edit math formula</strong> to reopen the original LaTeX and display mode.
      </li>
      <li>
        With the equation selected, use <strong>Bold</strong> (<kbd>Ctrl</kbd>/<kbd>Cmd</kbd> +
        <kbd>B</kbd>) and the <strong>Font size</strong> dropdown to style the whole equation.
      </li>
    </ol>
    <p>
      Styling is preserved when the LaTeX is edited and in the saved HTML. Editing requires math
      authoring to be enabled and the formula to keep its original LaTeX annotation.
    </p>
  </section>

  <section>
    <h2>Edit values without LaTeX</h2>
    <ol>
      <li>Insert a fraction from the Σ row, or select one already in the document.</li>
      <li>
        Choose <strong>Edit values</strong>, double-click the numerator or denominator, or press
        <kbd>F2</kbd>.
      </li>
      <li>
        Change the <strong>Numerator</strong> from <code>a</code> to <code>b</code>; the equation
        updates as you type.
      </li>
      <li>Tap <strong>Done</strong>, press <kbd>Enter</kbd>, or click away to close the fields.</li>
    </ol>
    <p>
      Toolbar templates with editable values use the same controls. For custom LaTeX that has no
      supported visual structure, use <strong>Σ Edit math formula</strong>.
    </p>
  </section>

  <section>
    <h2>Saving and display</h2>
    <p>
      <code>getValue()</code> and textarea submissions include MathML with the LaTeX source kept in
      the annotation. Modern browsers render that without KaTeX or Visual Weaver at all. Older
      WebViews and HTML consumers without MathML support may not.
    </p>
    <div class="docs-callout is-warn">
      <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
      <div>
        <strong>Sanitizing math</strong>
        <p>
          If you sanitize saved HTML, allow the presentation MathML elements and attributes your app
          needs. Never enable arbitrary HTML or event handlers inside math.
        </p>
      </div>
    </div>
    <p>
      For syntax support and limitations, see the
      <a href="https://katex.org/docs/supported.html" target="_blank" rel="noreferrer"
        >KaTeX supported functions</a
      >
      list.
    </p>
  </section>
</template>
