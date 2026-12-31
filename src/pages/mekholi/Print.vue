<script setup lang="ts"></script>

<template>
  <header>
    <p class="docs-eyebrow">Reference</p>
    <h1>Print workflow</h1>
    <p class="docs-lead">
      Checks to run before publishing Mekholi in print, PDF or other documents.
    </p>
  </header>

  <section>
    <h2>Before you publish</h2>
    <ol>
      <li>
        <strong>Check every letter, conjunct and mark</strong> with native-language text, not only
        the repertoire.
      </li>
      <li>
        <strong>Review small text at the real printed size.</strong> Thin strokes can disappear and
        heavy counters can close up.
      </li>
      <li>
        <strong>Check line spacing and clipping.</strong> Pay special attention to below-base vowel
        signs and stacked marks.
      </li>
      <li>
        <strong>Export the PDF with the chosen fonts embedded.</strong> Then inspect the font list
        and the glyph output in the PDF.
      </li>
      <li>
        <strong>Make a physical proof</strong> on the intended paper with the intended printing
        process.
      </li>
    </ol>
  </section>

  <section>
    <h2>Choose explicit styles</h2>
    <p>Use the TTF files in a Unicode-aware application.</p>
    <p>
      Select the shipped weights directly. Do not rely on synthetic bold or slant, because the
      application's fake styles are not designed for this family.
    </p>
  </section>

  <div class="ke-callout is-warn">
    <i class="fa-solid fa-file-pdf" aria-hidden="true"></i>
    <div>
      <strong>The specimen PDF is a raster proof, not a press certification</strong>
      <p>
        The PDF sheets supplied with the project are raster images, not PDFs with embedded fonts. No
        production press test has been completed, and this page does not certify PDF/X output.
      </p>
    </div>
  </div>
</template>
