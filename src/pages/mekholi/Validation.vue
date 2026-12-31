<script setup lang="ts"></script>

<template>
  <header>
    <p class="docs-eyebrow">Reference</p>
    <h1>Validation &amp; limits</h1>
    <p class="docs-lead">
      What the project's checks cover, what a pass means, and what still needs review before you
      rely on the font.
    </p>
  </header>

  <section>
    <h2>What was checked</h2>
    <p>
      The current font build passed <strong>73,854 cases</strong> in total: 4,103 representative and
      synthetic strings for each style. The full machine-readable report is in the project's
      <a
        href="https://sisir-sinha.github.io/Mekholi-Fonts/mekholi-family/documentation/validation.json"
        target="_blank"
        rel="noreferrer"
        >validation.json</a
      >.
    </p>
    <ul>
      <li>TTF table and full-file checksums pass, and outlines load with no newly empty glyphs.</li>
      <li>Coverage and glyph selection and cluster mapping match the upstream font.</li>
      <li>
        No missing output glyphs, and no overflow beyond the chosen Windows vertical metrics,
        occurred in the tested corpus.
      </li>
      <li>
        License, weight, style and embedding metadata were checked. The WOFF and WOFF2 files reopen
        with the same character map and glyph order as the TTF files.
      </li>
    </ul>
  </section>

  <div class="ke-callout is-warn">
    <i class="fa-solid fa-clipboard-check" aria-hidden="true"></i>
    <div>
      <strong>“Pass” is limited to those checks</strong>
      <p>
        It does not certify every conjunct, collision, contour, stacked mark, hinting behaviour,
        optical weight, browser, operating system or printing workflow.
      </p>
    </div>
  </div>

  <section>
    <h2>Known limits</h2>
    <ul>
      <li>
        Grid-fitting (hinting) instructions were removed from the build. They were not regenerated.
      </li>
      <li>
        Native-language review is still required before you claim support for Bishnupriya Manipuri.
      </li>
      <li>
        The italic-labelled styles are mechanical 12° slants. They have not had an optical redesign.
      </li>
      <li>
        Unicode coverage is not the same as language completeness. See
        <RouterLink :to="{ name: 'mk-coverage' }">Coverage &amp; shaping</RouterLink>.
      </li>
    </ul>
  </section>

  <section>
    <h2>Before you rely on Mekholi</h2>
    <ol>
      <li>
        Test with native-language text, including the letters, conjuncts, marks, punctuation and
        numerals you need.
      </li>
      <li>Test in every application and browser you intend to support.</li>
      <li>
        For printed output, work through the
        <RouterLink :to="{ name: 'mk-print' }">print workflow</RouterLink> before publishing.
      </li>
    </ol>
  </section>
</template>
