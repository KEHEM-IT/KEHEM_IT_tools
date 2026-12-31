<script setup lang="ts">
import MekholiTester from '@/components/mekholi/MekholiTester.vue'
</script>

<template>
  <header>
    <p class="docs-eyebrow">Getting started</p>
    <h1>Playground</h1>
    <p class="docs-lead">
      Type your own text, choose a weight and style, and see which characters the font maps
      directly.
    </p>
  </header>

  <MekholiTester />

  <section>
    <h2>What this playground does</h2>
    <ul>
      <li>
        <strong>Sample text:</strong> choose a preset (Name, Repertoire, Digits or Latin), or type
        your own text. The presets are not native-language prose.
      </li>
      <li>
        <strong>Weight and italic:</strong> pick one of the nine weights, and turn on Italic for the
        slanted styles.
      </li>
      <li>
        <strong>Size, leading, tracking and alignment:</strong> each change shows at once in the
        preview.
      </li>
      <li>
        <strong>Coverage notice:</strong> lists the characters in your text that the font does not
        map. They may show as boxes or in a fallback font.
      </li>
      <li>
        <strong>Copy CSS:</strong> copies the rules for the current settings. Load the web-font
        stylesheet on your own site first.
      </li>
    </ul>
  </section>

  <section>
    <h2>Share and PNG export</h2>
    <p>
      The upstream sandbox also has <strong>Share</strong> and <strong>Export PNG</strong>, which
      this page does not offer. Share encodes up to 1,500 characters in the URL fragment, and the
      sample is not uploaded. Export PNG makes a 2× raster proof in your browser. Its line wrapping
      can differ from the on-screen preview, and long unbreakable sequences can overflow. Use the
      <a
        href="https://sisir-sinha.github.io/Mekholi-Fonts/playground.html"
        target="_blank"
        rel="noreferrer"
        >upstream sandbox</a
      >
      for those features.
    </p>
    <p>
      Anyone you send a shared link to can read its text, so keep confidential text out of shared
      links.
    </p>
  </section>

  <section>
    <h2>Notes</h2>
    <ul>
      <li>
        Presets use the repertoire from the project page. They are not native-language prose, so
        paste your own sample to judge the font.
      </li>
      <li>
        Your text stays in this browser. It is not sent anywhere, and this site does not store it.
      </li>
      <li>
        Coverage means the font has a glyph for the code point. It does not check shaping, conjuncts
        or language correctness.
      </li>
    </ul>
  </section>
</template>
