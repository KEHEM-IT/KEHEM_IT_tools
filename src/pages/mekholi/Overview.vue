<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { RouterLink } from 'vue-router'

const CDN_URL =
  'https://cdn.jsdelivr.net/gh/sisir-sinha/Mekholi-Fonts/mekholi-family/fonts/web/Mekholi-Regular.woff2'

const copied = ref(false)
let resetTimer: number | undefined

async function copyCdnUrl() {
  try {
    await navigator.clipboard.writeText(CDN_URL)
    copied.value = true
    window.clearTimeout(resetTimer)
    resetTimer = window.setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    /* clipboard unavailable: the URL is still visible to copy by hand */
  }
}

onBeforeUnmount(() => window.clearTimeout(resetTimer))
</script>

<template>
  <section class="docs-hero" data-ke-island data-ke-toc-skip>
    <p class="docs-hero-badge">Experimental · SIL OFL 1.1</p>
    <h1>A serif for Bishnupriya Manipuri, set in <span class="docs-hero-grad">Mekholi</span></h1>
    <p class="docs-lead">
      Mekholi is a serif font project for Bishnupriya Manipuri in Bengali script. It ships as
      <strong>eighteen static styles</strong> in TTF, WOFF and WOFF2, under an open license.
    </p>
    <div class="docs-hero-actions">
      <RouterLink class="ke-btn ke-btn-primary" :to="{ name: 'mk-install' }">
        Install the font
        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </RouterLink>
      <RouterLink class="ke-btn" :to="{ name: 'mk-playground' }">
        <i class="fa-solid fa-flask-vial" aria-hidden="true"></i>
        Try the playground
      </RouterLink>
      <a
        class="ke-btn ke-btn-quiet"
        href="https://github.com/sisir-sinha/Mekholi-Fonts"
        target="_blank"
        rel="noreferrer"
      >
        <i class="fa-brands fa-github" aria-hidden="true"></i>
        Source
      </a>
    </div>
  </section>

  <section class="mk-cdn" aria-labelledby="mk-cdn-title">
    <div class="mk-cdn-head">
      <span class="mk-cdn-icon" aria-hidden="true">
        <i class="fa-solid fa-cloud-arrow-down"></i>
      </span>
      <div>
        <p id="mk-cdn-title" class="mk-cdn-title">Load Mekholi from the CDN</p>
        <p class="mk-cdn-note">Regular weight · WOFF2 · served by jsDelivr</p>
      </div>
    </div>
    <div class="mk-cdn-pill">
      <code class="mk-cdn-url"
        >https://cdn.jsdelivr.net/gh/sisir-sinha/Mekholi-Fonts/mekholi-family/fonts/web/Mekholi-Regular.woff2</code
      >
      <button
        type="button"
        class="mk-cdn-copy"
        :class="{ 'is-copied': copied }"
        :aria-label="copied ? 'CDN link copied' : 'Copy CDN link'"
        @click="copyCdnUrl"
      >
        <i :class="copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'" aria-hidden="true"></i>
        <span>{{ copied ? 'Copied' : 'Copy link' }}</span>
      </button>
    </div>
  </section>

  <div class="mk-specimen-card mk-specimen mk-hero-card" lang="bpy" data-ke-island>
    <p class="mk-hero-glyph">মেখলি</p>
    <span class="mk-divider" aria-hidden="true"></span>
    <p class="mk-poem">
      কালে কালে কালর কথা নাহুনানি নাকরের,<br />
      জিগয় বনহান পুড়িয়া আনলে কাচায় মজায় নাধরের
    </p>
    <p class="mk-poem-author">— গোকুলানন্দ গীতিস্বামী</p>
    <div class="mk-chips">
      <span>অ আ ক খ র ৱ ৰ ক্ষ জ্ঞ</span>
      <span>১ ২ ৩ ৪ ৫ ৬ ৭ ৮ ৯ ০</span>
    </div>
  </div>

  <div class="ke-callout is-warn">
    <i class="fa-solid fa-flask" aria-hidden="true"></i>
    <div>
      <strong>An experimental family, not a finished typeface</strong>
      <p>
        Mekholi currently derives from Kalpurush, and its base is 3% wider. Extra weights are
        generated mechanically, and the italic-labelled styles are slanted uprights. Distinctive
        redraws, native-language approval and optical refinement are still ahead.
      </p>
    </div>
  </div>

  <section>
    <h2>At a glance</h2>
    <div class="ke-cards">
      <div class="ke-card">
        <strong>18 static styles</strong>
        <p>Nine weights from 100 to 900, each upright and slanted.</p>
      </div>
      <div class="ke-card">
        <strong>586 glyphs per style</strong>
        <p>210 code points mapped directly, including basic Latin and Bengali digits.</p>
      </div>
      <div class="ke-card">
        <strong>TTF, WOFF, WOFF2</strong>
        <p>TTF for desktop and print, WOFF2 for the web. No installer or tracker.</p>
      </div>
      <div class="ke-card">
        <strong>SIL OFL 1.1</strong>
        <p>Free to use, self-host, embed and bundle, with the license kept alongside.</p>
      </div>
    </div>
  </section>

  <section>
    <h2>Who made it</h2>
    <ul>
      <li><strong>Design:</strong> Surajit Singha Sisir</li>
      <li><strong>Development:</strong> Ningshing Che</li>
      <li>
        <strong>Based on:</strong> Kalpurush by Md. Tanbin Islam Siyam, developed under the Avro
        Font Development Project. Its Latin is based on Gentium. Credit does not imply endorsement.
      </li>
    </ul>
    <p>Version 1.0 is the project's first family. It is not a production approval.</p>
  </section>

  <section>
    <h2>Names and targets</h2>
    <ul>
      <li><strong>Display name:</strong> মেখলি</li>
      <li>
        <strong>Family name:</strong> Mekholi. The installable family keeps this name, even though
        the display name is in Bengali script.
      </li>
      <li><strong>Targets:</strong> web and print media</li>
      <li><strong>Formats:</strong> static TTF, WOFF and WOFF2</li>
      <li>
        <strong>Version:</strong> 1.0, Experimental Family 1. It is a Kalpurush-derived experiment,
        not a finished original typeface.
      </li>
    </ul>
  </section>

  <section>
    <h2>Where to next</h2>
    <ul>
      <li>
        <RouterLink :to="{ name: 'mk-install' }">Install</RouterLink>: desktop installs and
        self-hosting for the web.
      </li>
      <li>
        <RouterLink :to="{ name: 'mk-playground' }">Playground</RouterLink>: type your own text and
        check which characters the font maps.
      </li>
      <li>
        <RouterLink :to="{ name: 'mk-coverage' }">Coverage &amp; shaping</RouterLink>: what is
        mapped, what is missing, and what still needs review.
      </li>
      <li>
        <RouterLink :to="{ name: 'mk-validation' }">Validation &amp; limits</RouterLink>: what the
        checks cover, and what a pass does not mean.
      </li>
      <li>
        <RouterLink :to="{ name: 'mk-contribute' }">Build &amp; contribute</RouterLink>: rebuild the
        fonts from source, and report issues.
      </li>
      <li>
        <RouterLink :to="{ name: 'mk-license' }">License</RouterLink>: what you can do with the font
        and how to credit it.
      </li>
    </ul>
  </section>
</template>
