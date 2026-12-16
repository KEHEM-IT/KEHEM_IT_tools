<script setup lang="ts">
const api = `const error = editor.insertReference('1', 'A Brief History of Time — Stephen Hawking')
if (error) console.warn(error)`

const markup = `<!-- inline citation -->
<sup id="ref-1"><a href="#reference-1">1</a></sup>

<!-- generated at the end of the document -->
<section class="visual-weaver-references">
  <h2>References:</h2>
  <ol>
    <li id="reference-1">
      A Brief History of Time — Stephen Hawking
      <a href="#ref-1" aria-label="Back to citation">↩</a>
    </li>
  </ol>
</section>`
</script>

<template>
  <header>
    <p class="docs-eyebrow">Guides</p>
    <h1>Citations</h1>
    <p class="docs-lead">
      Linked superscript citations with a generated references list. The reference button is
      separate from ordinary superscript so citations stay traceable.
    </p>
  </header>

  <section>
    <h2>Insert a citation</h2>
    <ol>
      <li>
        Select a number such as <strong>1</strong>, or place the caret where the citation belongs.
      </li>
      <li>Click <strong>Insert reference</strong> in the toolbar.</li>
      <li>
        Enter the citation text, for example <em>A Brief History of Time — Stephen Hawking</em>.
        When you start from the caret, the dialog suggests the next unused number.
      </li>
    </ol>
    <p>
      The superscript number links to the matching item in a <strong>References:</strong> section at
      the end of the article. The anchor icon jumps back to the inline citation. If you supply a
      source URL, the reference text links to it in published HTML.
    </p>
  </section>

  <section>
    <h2>Programmatic insertion</h2>
    <pre><code>{{ api }}</code></pre>
    <p>
      <code>insertReference(number, text, url?)</code> returns <code>null</code> on success or an
      error message describing what was wrong.
    </p>
  </section>

  <section>
    <h2>Output structure</h2>
    <p>The saved HTML keeps the two-way links so readers can jump in both directions:</p>
    <pre><code>{{ markup }}</code></pre>
    <div class="docs-callout is-warn">
      <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
      <div>
        <strong>Do not strip ids or fragments</strong>
        <p>
          If you sanitize saved HTML, preserve <code>id</code> and fragment <code>href</code>
          attributes, or both jumps stop working.
        </p>
      </div>
    </div>
  </section>

  <section>
    <h2>Availability</h2>
    <p>
      Citations are part of both builds — the Full editor and the standalone
      <RouterLink :to="{ name: 'vw-lite' }">Lite build</RouterLink> both expose
      <code>reference</code> and <code>insertReference()</code>.
    </p>
  </section>
</template>
