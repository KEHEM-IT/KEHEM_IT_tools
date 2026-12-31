<script setup lang="ts">
import { COVERED_COUNT, COVERED_RANGES } from '@/config/mekholi/coverage'

const hex = (cp: number) => `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`

const rows = COVERED_RANGES.map(([from, to]) => {
  const count = to - from + 1
  const sample = Array.from({ length: Math.min(count, 12) }, (_, i) =>
    String.fromCodePoint(from + i),
  ).join(' ')
  return {
    label: from === to ? hex(from) : `${hex(from)}–${hex(to)}`,
    count,
    sample,
  }
})
</script>

<template>
  <header>
    <p class="docs-eyebrow">Reference</p>
    <h1>Coverage &amp; shaping</h1>
    <p class="docs-lead">
      Which characters the font maps, which assigned Bengali characters are missing, and how the
      script is shaped.
    </p>
  </header>

  <section>
    <h2>What is mapped</h2>
    <p>
      Every style keeps <strong>586 glyphs</strong> and
      <strong>{{ COVERED_COUNT }}</strong> directly mapped Unicode code points. These include basic
      Latin, ASCII and Bengali digits, and much of the Bengali and Assamese script.
    </p>
    <div class="docs-table-wrap">
      <table class="mk-range-table">
        <thead>
          <tr>
            <th>Code points</th>
            <th>Count</th>
            <th>Sample</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.label">
            <td>{{ row.label }}</td>
            <td>{{ row.count }}</td>
            <td class="mk-specimen" lang="bpy" data-ke-island>{{ row.sample }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      The full code-point list is in the project's
      <a
        href="https://sisir-sinha.github.io/Mekholi-Fonts/assets/coverage.json"
        target="_blank"
        rel="noreferrer"
        >coverage.json</a
      >. The playground checks typed text against the same list.
    </p>
    <p>
      The checker is a direct character-map test. It treats whitespace and ZWJ/ZWNJ separately. It
      does not apply normalization, variation sequences or complex shaping, so a mapped character
      can still shape poorly in context.
    </p>
  </section>

  <section>
    <h2>Known gaps</h2>
    <p>
      These assigned Bengali-block code points are not mapped in this version. Text that uses them
      may show a box or fall back to another font:
    </p>
    <ul class="mk-coverage-list">
      <li>U+0980</li>
      <li>U+09FB</li>
      <li>U+09FC</li>
      <li>U+09FD</li>
      <li>U+09FE</li>
    </ul>
    <div class="ke-callout is-warn">
      <i class="fa-solid fa-language" aria-hidden="true"></i>
      <div>
        <strong>Unicode coverage is not language completeness</strong>
        <p>
          The project has not yet verified a complete Bishnupriya Manipuri alphabet and corpus. That
          includes the use of ৰ and ৱ, punctuation, numerals and uncommon conjuncts. Check these
          with native-language text before you claim full support.
        </p>
      </div>
    </div>
  </section>

  <section>
    <h2>Shaping and spacing</h2>
    <ul>
      <li>
        The family inherits the Kalpurush shaping features (<code>beng</code> and
        <code>bng2</code>), including substitutions and mark positioning.
      </li>
      <li>
        Use a modern shaping engine. Do not insert spaces inside conjuncts, and do not strip the
        virama or joiners to “fix” rendering.
      </li>
      <li>
        Letter-spacing can disrupt the rhythm of connected script. Use it sparingly, if at all.
      </li>
      <li>
        The base is 3% wider than Kalpurush. That width is applied consistently to outlines,
        advances and horizontal positioning.
      </li>
      <li>
        Mechanical weights keep the original advances. Italic-labelled styles shear their anchors
        and offsets to follow the slant.
      </li>
    </ul>
  </section>

  <section>
    <h2>Vertical metrics</h2>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th>Metric</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>hhea / typo ascent</td>
            <td>1100</td>
          </tr>
          <tr>
            <td>hhea / typo descent</td>
            <td>−650</td>
          </tr>
          <tr>
            <td>Line gap</td>
            <td>0</td>
          </tr>
          <tr>
            <td>Windows ascent / descent</td>
            <td>1300 / 700</td>
          </tr>
          <tr>
            <td>Units per em</td>
            <td>1000</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      A web line-height of <code>1.75</code> is a good starting point, not a requirement. Adjust it
      for each layout.
    </p>
  </section>
</template>
