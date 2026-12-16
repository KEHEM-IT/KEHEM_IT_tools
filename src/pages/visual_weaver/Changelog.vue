<script setup lang="ts">
interface Release {
  version: string
  date: string
  current?: boolean
  groups: { title: string; items: string[] }[]
}

const releases: Release[] = [
  {
    version: '1.3.3',
    date: '2026-12-09',
    current: true,
    groups: [
      {
        title: 'Added',
        items: [
          'Inline value editing for toolbar formulas and existing fractions, without opening the LaTeX modal.',
          'LaTeX changes now update the document live, with no separate Insert or Save step.',
          'Nth root, derivative, partial derivative, absolute value, logarithm, vector, product and inequality tools.',
        ],
      },
    ],
  },
  {
    version: '1.3.2',
    date: '2026-12-09',
    groups: [
      {
        title: 'Added',
        items: [
          'In-place formula editing and Bold and Font size formatting for selected equations.',
        ],
      },
    ],
  },
  {
    version: '1.3.1',
    date: '2026-12-09',
    groups: [
      {
        title: 'Added',
        items: [
          'Direct-insert math tools and optional values on the Σ toolbar row, keeping the custom LaTeX modal and API.',
          'An opt-in Math formulas toggle for the Full editor in the live playground.',
        ],
      },
    ],
  },
  {
    version: '1.3.0',
    date: '2026-12-09',
    groups: [
      {
        title: 'Added',
        items: [
          'Opt-in LaTeX formula authoring with live preview and native MathML export in the Full editor.',
        ],
      },
      {
        title: 'Fixed',
        items: ['Website icon rendering by embedding Font Awesome paths directly in the HTML.'],
      },
    ],
  },
  {
    version: '1.2.0',
    date: '2026-12-09',
    groups: [
      {
        title: 'Added',
        items: [
          'Per-editor tool disabling and custom toolbar layouts in Full and Lite, with examples for CDN, frameworks, server templates and WordPress.',
          'Documentation for ImgBB image uploads with a server-side Express proxy example.',
          'A Run HTML button to render the current playground output in a sandboxed preview.',
          'Previous and Next guide links and Font Awesome SVG icons across the website and documentation.',
          'Open Graph and X sharing metadata with the technology showcase cover.',
          'Subtle homepage hero motion that respects reduced-motion preferences.',
          'A slide and backdrop fade when opening and closing the mobile navigation drawer.',
        ],
      },
    ],
  },
  {
    version: '1.1.5',
    date: '2026-12-09',
    groups: [
      {
        title: 'Added',
        items: [
          'Automatic previews for supported video links, without a separate load button or playback checkbox.',
          'ImgBB-style image upload responses are accepted alongside custom endpoint responses.',
          'A mobile navigation drawer with the main site links and the documentation sidebar on docs pages.',
        ],
      },
    ],
  },
  {
    version: '1.1.4',
    date: '2026-12-09',
    groups: [
      {
        title: 'Added',
        items: [
          'Readable colour names and hex values on swatch hover and keyboard focus, with expanded text and highlight palettes.',
          'A Light / Dark switch in the live playground that does not change the rest of the site theme.',
        ],
      },
    ],
  },
  {
    version: '1.1.3',
    date: '2026-12-09',
    groups: [
      {
        title: 'Fixed',
        items: [
          'Alignment of selected video embeds and pasted iframes, preserved when resizing and round-tripping HTML.',
        ],
      },
      {
        title: 'Changed',
        items: [
          'The homepage hero is shorter on mobile, brings the live editor into view sooner, and avoids stale site assets after deployment.',
        ],
      },
    ],
  },
  {
    version: '1.1.2',
    date: '2026-12-09',
    groups: [
      {
        title: 'Added',
        items: [
          'Slim, theme-aware scrollbars for the editor, tool menus and documentation.',
          'Mekholi as the first font in the Full editor’s default Font menu.',
        ],
      },
    ],
  },
  {
    version: '1.1.0',
    date: '2026-12-09',
    groups: [
      {
        title: 'Added',
        items: [
          'Standalone Visual Weaver Lite JavaScript and CSS, available on jsDelivr and through the npm subpaths visual-weaver/lite and visual-weaver/lite.css.',
          'Superscript, subscript and linked article citations in Lite.',
        ],
      },
      {
        title: 'Changed',
        items: [
          'Full and Lite production builds ship minified JavaScript and CSS. npm includes ESM, CommonJS, browser builds and TypeScript declarations.',
          'The playground switches between the separate Full and Lite builds while preserving the current draft.',
        ],
      },
    ],
  },
  {
    version: '1.0.0',
    date: '2026-12-09',
    groups: [
      {
        title: 'Added',
        items: [
          'Initial tagged release with top and selection-based floating toolbars, rich-text formatting, keyboard shortcuts and an essentials-only Lite preset in the full bundle.',
          'Image captions and previews, video previews, selectable and resizable media and tables, contextual table row and column insertion and a visual table-size picker.',
          'Linked superscript citations, an automatically generated References section and backlinks to the article.',
          'A GitHub Pages playground, framework integration examples and version-pinned jsDelivr assets.',
        ],
      },
    ],
  },
]
</script>

<template>
  <header>
    <p class="docs-eyebrow">Reference</p>
    <h1>Changelog</h1>
    <p class="docs-lead">
      Visual Weaver releases, newest first. The full history with comparison links lives in the
      <a
        href="https://github.com/KEHEM-IT/Visual-Weaver/blob/main/CHANGELOG.md"
        target="_blank"
        rel="noreferrer"
        >CHANGELOG</a
      >
      in the repository.
    </p>
  </header>

  <section>
    <h2>Releases</h2>
    <div
      v-for="release in releases"
      :key="release.version"
      class="ke-callout"
      :class="release.current ? 'is-info' : ''"
      style="display: block"
    >
      <div
        style="
          display: flex;
          align-items: baseline;
          gap: 0.6rem;
          flex-wrap: wrap;
          margin-bottom: 0.6rem;
        "
      >
        <strong style="font-size: 1.02rem">v{{ release.version }}</strong>
        <span style="font-size: 0.8rem; color: var(--ke-color-muted)">{{ release.date }}</span>
        <span
          v-if="release.current"
          style="
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            color: var(--ke-color-accent-ink);
          "
        >
          Current
        </span>
      </div>

      <div v-for="group in release.groups" :key="group.title" style="margin-bottom: 0.5rem">
        <h3 style="margin: 0.6rem 0 0.3rem; font-size: 0.86rem">{{ group.title }}</h3>
        <ul style="margin: 0 0 0.5rem">
          <li v-for="item in group.items" :key="item" style="font-size: 0.88rem">{{ item }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>
