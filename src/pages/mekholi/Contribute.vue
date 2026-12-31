<script setup lang="ts"></script>

<template>
  <header>
    <p class="docs-eyebrow">Reference</p>
    <h1>Build &amp; contribute</h1>
    <p class="docs-lead">
      Rebuild the static fonts from the project's source, regenerate the documentation, and report
      what you find.
    </p>
  </header>

  <section>
    <h2>Rebuild the fonts</h2>
    <p>
      The project bundle includes the upstream input and the Python build tools. On Linux, install
      Python 3.11 or later and the FreeType shared library. Then run these commands from the family
      directory:
    </p>
    <pre><code>cd mekholi-family
pip install -r source/requirements.txt
python source/build_family.py
python source/validate_family.py</code></pre>
    <p>
      The build uses fontTools, FreeType contour offsets, Skia PathOps cleanup, Brotli and HarfBuzz
      validation. It produces static fonts. The exact dependency versions are pinned in
      <code>source/requirements.txt</code>.
    </p>
    <div class="ke-callout is-info">
      <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
      <div>
        <strong>The input is a binary font, not a design source</strong>
        <p>
          The build starts from a compiled font, not from an original multi-master design file. Plan
          glyph changes with that in mind.
        </p>
      </div>
    </div>
  </section>

  <section>
    <h2>Regenerate the documentation</h2>
    <p>
      These scripts belong to the upstream Mekholi repository. From its root, they regenerate the
      documentation pages and the ZIP package:
    </p>
    <pre><code>python tools/build_site.py
python tools/check_site.py</code></pre>
    <p>They do not regenerate this site, which is built from the KEHEM IT Tools repository.</p>
  </section>

  <section>
    <h2>Suggested next work</h2>
    <ul>
      <li>A verified language corpus for Bishnupriya Manipuri.</li>
      <li>Distinct letterform redraws.</li>
      <li>Optical masters for the weights, rather than mechanical ones.</li>
      <li>Real italic designs, in place of the mechanical slants.</li>
      <li>Refined spacing and mark placement.</li>
      <li>Hinting, and tests on each platform and in print.</li>
    </ul>
  </section>

  <section>
    <h2>Report an issue</h2>
    <p>Include the following with each report:</p>
    <ul>
      <li>The exact text or code points.</li>
      <li>The style (weight and italic) and the size.</li>
      <li>The application and its version, and the operating system.</li>
      <li>A screenshot or PDF.</li>
    </ul>
    <p>
      Send reports to the upstream project's
      <a href="https://github.com/sisir-sinha/Mekholi-Fonts/issues" target="_blank" rel="noreferrer"
        >issue tracker</a
      >.
    </p>
  </section>
</template>
