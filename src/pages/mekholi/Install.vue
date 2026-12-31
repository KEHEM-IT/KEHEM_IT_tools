<script setup lang="ts">
import CodeTabs from '@/components/docs/CodeTabs.vue'

const webCss = `<link rel="stylesheet" href="fonts/mekholi/mekholi.css">
<p class="mekholi" lang="bpy">মেখলি</p>`

const webRules = `.mekholi {
  font-family: 'Mekholi', serif;
  font-weight: 400;
  font-style: normal;
  font-synthesis: none;
  line-height: 1.75;
}
h1.mekholi { font-weight: 700; }
em.mekholi { font-style: italic; }`

const onePiece = `@font-face {
  font-family: 'Mekholi';
  src: url('./Mekholi-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}`

const tabs = [
  { label: 'Stylesheet', icon: 'code', lang: 'xml', code: webCss },
  { label: 'Rules', icon: 'palette', lang: 'css', code: webRules },
]
</script>

<template>
  <header>
    <p class="docs-eyebrow">Getting started</p>
    <h1>Installation</h1>
    <p class="docs-lead">
      Install the desktop fonts on Windows, macOS or Linux, or self-host the web files on your own
      site.
    </p>
  </header>

  <section>
    <h2>Get the package</h2>
    <p>
      The full package (about 7 MB) holds all 18 styles as TTF, WOFF and WOFF2, along with the web
      stylesheet, OFL text, source inputs and validation reports.
    </p>
    <p>
      <a
        class="ke-btn ke-btn-primary"
        href="https://sisir-sinha.github.io/Mekholi-Fonts/downloads/Mekholi-v1.0-experimental-18-styles.zip"
        target="_blank"
        rel="noreferrer"
      >
        <i class="fa-solid fa-download" aria-hidden="true"></i>
        Download all 18 styles (ZIP)
      </a>
    </p>
    <p>No installer, account or online subscription is required.</p>
  </section>

  <section>
    <h2>Package contents</h2>
    <p>
      The ZIP holds 54 font files, 18 in each of TTF, WOFF and WOFF2, along with the web stylesheet,
      source inputs, build tools, validation reports and license documents. No installer, tracker or
      online subscription is needed.
    </p>
    <div class="docs-table-wrap">
      <table>
        <thead>
          <tr>
            <th>Path</th>
            <th>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>fonts/ttf/</code></td>
            <td>Installable desktop and print fonts</td>
          </tr>
          <tr>
            <td><code>fonts/web/</code></td>
            <td>WOFF and WOFF2 files, and the family @font-face stylesheet</td>
          </tr>
          <tr>
            <td><code>source/</code></td>
            <td>Upstream input and the reproducible font-generation tools</td>
          </tr>
          <tr>
            <td><code>documentation/</code></td>
            <td>Provenance, manifest, validation and file hashes</td>
          </tr>
          <tr>
            <td><code>specimens/</code></td>
            <td>Standalone preview, and raster PNG and PDF proof sheets</td>
          </tr>
          <tr>
            <td><code>OFL.txt</code>, <code>OFL-FAQ.txt</code>, <code>FONTLOG.txt</code></td>
            <td>License, license FAQ and the list of changes</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      The repository's original <code>ttf/</code> reference files are separate third-party fonts,
      not Mekholi outputs. The Mekholi OFL notice does not relicense SutonnyOMJ.
    </p>
  </section>

  <section>
    <h2>Install on desktop</h2>

    <h3>Windows</h3>
    <ol>
      <li>Extract the ZIP and open <code>fonts/ttf/</code>.</li>
      <li>Select the styles you need, right-click, and choose <strong>Install</strong>.</li>
      <li>Restart your design or document application and choose Mekholi.</li>
    </ol>

    <h3>macOS</h3>
    <p>
      Open the TTF files in Font Book and install them. Remove any older Mekholi test builds first
      so that only one copy is active.
    </p>

    <h3>Linux</h3>
    <p>Copy the TTF files to a font folder and refresh the font cache:</p>
    <pre><code>mkdir -p ~/.local/share/fonts/Mekholi
# Copy the desired TTF files into that directory, then:
fc-cache -f</code></pre>

    <div class="ke-callout is-warn">
      <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
      <div>
        <strong>Do not install two Mekholi builds at once</strong>
        <p>
          Install only the current family. Remove the earlier standalone prototype before you add
          it, or applications may show the old design.
        </p>
      </div>
    </div>

    <p>
      Modern apps group styles by their typographic names. Older apps may list each weight as its
      own family, such as <em>Mekholi Thin</em>, with Regular and Italic linked together.
    </p>
  </section>

  <section>
    <h2>Use on the web</h2>
    <p>
      Copy the complete <code>fonts/web/</code> folder and keep the relative paths in
      <code>mekholi.css</code> intact. Prefer WOFF2; WOFF is provided as an alternative. TTF is
      meant for desktop and print.
    </p>
    <CodeTabs :tabs="tabs" label="Web setup" />
    <p>
      Use <code>lang="bpy"</code> for Bishnupriya Manipuri text, and the matching language tag for
      anything else. Declaring a language does not prove that the font covers its whole orthography.
    </p>
  </section>

  <section>
    <h2>Load only what you need</h2>
    <p>
      The stylesheet declares all 18 faces, but browsers download only the faces a page uses. To
      keep the CSS small, keep just the declarations you need, such as Regular only:
    </p>
    <pre><code>{{ onePiece }}</code></pre>
    <p>
      Keep the OFL text with any font files you redistribute. The OFL text for this site is served
      at
      <code>/fonts/mekholi/OFL.txt</code>.
    </p>
  </section>

  <section>
    <h2>Hosting notes</h2>
    <ul>
      <li>
        Serve fonts with the right MIME types: <code>font/woff2</code>, <code>font/woff</code>,
        <code>font/ttf</code>.
      </li>
      <li>If the fonts are on another origin, allow it with CORS.</li>
      <li>
        Use relative paths. On GitHub project Pages, root-relative paths drop the project folder.
      </li>
      <li>
        Load the family with <code>font-display: swap</code> so text shows before the font arrives.
      </li>
    </ul>
  </section>
</template>
