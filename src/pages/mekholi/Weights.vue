<script setup lang="ts">
const downloadBase = 'https://sisir-sinha.github.io/Mekholi-Fonts/mekholi-family/fonts/ttf/'

const styles = [
  { weight: 100, name: 'Thin', italic: false },
  { weight: 100, name: 'Thin Italic', italic: true },
  { weight: 200, name: 'Extra Light', italic: false },
  { weight: 200, name: 'Extra Light Italic', italic: true },
  { weight: 300, name: 'Light', italic: false },
  { weight: 300, name: 'Light Italic', italic: true },
  { weight: 400, name: 'Regular', italic: false },
  { weight: 400, name: 'Regular Italic', italic: true },
  { weight: 500, name: 'Medium', italic: false },
  { weight: 500, name: 'Medium Italic', italic: true },
  { weight: 600, name: 'Semi Bold', italic: false },
  { weight: 600, name: 'Semi Bold Italic', italic: true },
  { weight: 700, name: 'Bold', italic: false },
  { weight: 700, name: 'Bold Italic', italic: true },
  { weight: 800, name: 'Extra Bold', italic: false },
  { weight: 800, name: 'Extra Bold Italic', italic: true },
  { weight: 900, name: 'Black', italic: false },
  { weight: 900, name: 'Black Italic', italic: true },
].map((s) => ({
  ...s,
  file: `Mekholi-${s.name.replace(/ /g, '')}.ttf`,
}))
</script>

<template>
  <header>
    <p class="docs-eyebrow">Reference</p>
    <h1>Weights &amp; styles</h1>
    <p class="docs-lead">
      Eighteen static fonts: nine weights, each upright and slanted. Each one is a separate file.
      There is no variable font.
    </p>
  </header>

  <section>
    <h2>All 18 styles</h2>
    <p>
      Click a filename to download that style's TTF file from the project site. The Thin to Black
      names are shown as the file labels use them.
    </p>
    <div class="docs-table-wrap">
      <table class="mk-weight-table">
        <thead>
          <tr>
            <th>Weight</th>
            <th>Style</th>
            <th>Sample</th>
            <th>Desktop file</th>
            <th>Download</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in styles" :key="s.file">
            <td>{{ s.weight }}</td>
            <td>{{ s.name }}</td>
            <td
              class="mk-sample mk-specimen"
              lang="bpy"
              data-ke-island
              :style="{ fontWeight: s.weight, fontStyle: s.italic ? 'italic' : 'normal' }"
            >
              মেখলি · অ আ ক র
            </td>
            <td>
              <a :href="downloadBase + s.file" target="_blank" rel="noreferrer">
                <code>{{ s.file }}</code>
              </a>
            </td>
            <td>
              <a
                class="ke-btn ke-btn-sm mk-download"
                :href="downloadBase + s.file"
                :download="s.file"
                target="_blank"
                rel="noreferrer"
                :aria-label="`Download ${s.name} (${s.file})`"
              >
                <i class="fa-solid fa-download" aria-hidden="true"></i>
                Download
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <div class="ke-callout is-info">
    <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
    <div>
      <strong>How the labels were made</strong>
      <p>
        Thin to Black are experimental assignments, not optically calibrated master weights.
        “Italic” means a mechanical 12° slant of the upright letterforms, not a newly drawn true
        italic. Spacing and mark placement in the italic styles have not had a full optical
        redesign.
      </p>
    </div>
  </div>

  <section>
    <h2>Which styles to ship</h2>
    <p>
      Pick explicit weights that you have tested, rather than letting the browser or application
      fake bold or slant. Synthetic styles are harder to predict and can look wrong on this family.
    </p>
  </section>
</template>
