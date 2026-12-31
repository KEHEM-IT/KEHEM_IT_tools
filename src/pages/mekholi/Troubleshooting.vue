<script setup lang="ts"></script>

<template>
  <header>
    <p class="docs-eyebrow">Reference</p>
    <h1>Troubleshooting</h1>
    <p class="docs-lead">Common problems with Mekholi and how to narrow them down.</p>
  </header>

  <section>
    <h2>Boxes or unexpected letterforms</h2>
    <p>
      Check the playground's list of unmapped characters, and use a Unicode-aware shaping
      application. Browsers can switch to another font without telling you. The font does not cover
      every script or symbol.
    </p>
  </section>

  <section>
    <h2>Wrong weight or italic</h2>
    <p>
      Make sure the requested file is present and the CSS declares a matching weight and style. In
      the browser's network panel, check for 404 or CORS errors. Turn off synthetic styles when you
      compare the real files.
    </p>
  </section>

  <section>
    <h2>The old design still appears</h2>
    <p>
      Remove duplicate prototype installs, restart the application, and refresh the font cache where
      it applies. Desktop font caches and browser caches are separate, so clear both.
    </p>
  </section>

  <section>
    <h2>Marks clip or lines overlap</h2>
    <p>
      Increase the line height, remove fixed heights and overflow clipping, and test in a current
      text engine. Record the exact code-point sequence when you report a bug.
    </p>
  </section>

  <section>
    <h2>The upstream playground does not load from a downloaded file</h2>
    <p>
      The upstream playground makes local font and JSON requests. Serve the files over HTTP, for
      example with <code>python -m http.server 8000</code>, and open them in your browser. The
      standalone specimen HTML in the bundle has its fonts embedded, so it works without a server.
    </p>
  </section>

  <section>
    <h2>Reporting an issue</h2>
    <p>Include:</p>
    <ul>
      <li>The exact text or code points.</li>
      <li>The style (weight and italic) and size.</li>
      <li>The application and version, and the operating system.</li>
      <li>A screenshot or PDF.</li>
    </ul>
    <p>
      Send reports to the project's
      <a href="https://github.com/sisir-sinha/Mekholi-Fonts/issues" target="_blank" rel="noreferrer"
        >issue tracker</a
      >.
    </p>
  </section>
</template>
