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
