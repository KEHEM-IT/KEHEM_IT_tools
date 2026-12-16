# KEHEM IT Tools

Vue 3 + TypeScript + Vue Router (Vite). Internal tools and documentation for KEHEM IT —
**live at https://tools.kehem.com**. Currently hosts the full Visual Weaver editor documentation.

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Script                 | Description                                          |
| ---------------------- | ---------------------------------------------------- |
| `npm run dev`          | Start the Vite dev server (http://localhost:5173)    |
| `npm run build`        | Type-check with `vue-tsc`, then build for production |
| `npm run preview`      | Preview the production build locally                 |
| `npm run type-check`   | Run `vue-tsc` only                                   |
| `npm run format`       | Format sources with Prettier                         |
| `npm run format:check` | Verify formatting without writing                    |

## Tools

| Tool              | Route                  | Notes                                                                                                       |
| ----------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------- |
| **Visual Weaver** | `/tools/visual-weaver` | Full documentation, API reference and a live playground for the `visual-weaver` rich-text editor. 18 pages. |

### Visual Weaver documentation

The documentation lives at **https://tools.kehem.com/tools/visual-weaver** and is built with a
dedicated docs shell (sidebar, search, on-this-page rail, light/dark theme). It is a separate
design from the upstream Visual Weaver site — everything for it lives under `visual_weaver/`.

Theming is global: `<html data-theme="light|dark">` is set before first paint by an inline script
in `index.html` from `localStorage['kehem-theme']`, falling back to `prefers-color-scheme`, and is
kept in sync by `src/composables/useTheme.ts`. The playground editor follows that theme by default
(`theme: 'auto'` in its panel resolves to the site theme).

Adding a documentation page:

1. Create `src/pages/visual_weaver/Something.vue` with a `<header>` (eyebrow, `<h1>`, lead) and
   `<section>` blocks, each starting with an `<h2>`.
2. Register it in `src/pages/visual_weaver/index.ts` (the `visualWeaverPages` map the router reads)
   — add the `{ path, name, component }` entry for its route in `src/router/index.ts`.
3. Add an entry to `src/config/visual_weaver/navigation.ts` — the sidebar, overview cards, search
   and previous/next links all read from that array.

Headings inside `data-ke-island`, `data-ke-toc-skip`, `.code-tabs` and `.ke-callout` are ignored by
the on-this-page rail automatically. Pages use the shared primitives (`.ke-cards`/`.ke-card`,
`.ke-callout`, `.ke-btn`) so they pick up any token change for free.

## Structure

The design system is shared; tools only add their own content on top.

```
src/
  main.ts                                  # loads tokens.css → base.css → docs.css, then mounts
  App.vue                                  # Two shells: plain app chrome, or the full-bleed docs shell
  router/index.ts                          # Route table + document title hook
  styles/
    tokens.css                             # THE design tokens (--ke-*): colour, elevation, radius, type, motion
    base.css                               # Reset, focus ring, skeletons, page transitions, control primitives
    docs.css                               # Shared docs shell: topbar, sidebar, prose, code, tables, TOC
    <tool>/                                # Tool-only overrides, loaded on that tool's routes
      theme.css                            #   e.g. styles/visual_weaver/theme.css
      playground.css                       #   e.g. styles/visual_weaver/playground.css
  components/
    docs/                                  # Tool-agnostic docs building blocks
      DocsShell.vue                        #   Topbar, sidebar, search, TOC, prev/next, skeleton swaps
      CodeTabs.vue                         #   Accessible tabbed code block with a copy button
      CodeBlock.vue                        #   Highlighted block with a copy button
      InstallCommand.vue                   #   `$ npm install <tool>` one-liner with a copy button
    layout/                                # Loading placeholders for the app chrome pages
      SkeletonHome.vue   SkeletonTools.vue
    <tool>/                                # Tool-only components
      DocsLayout.vue                       #   Wraps DocsShell with this tool's config
      PlaygroundStage.vue                  #   The live editor stage + HTML output (solo or with a panel slot)
      PlaygroundPanel.vue                  #   Settings panel that injects the stage's state
  composables/
    useTheme.ts                            # Global light/dark theme
    useDrawer.ts                           # Drawer/menu behaviour: outside click, Escape, scroll lock
    docs/                                  # Tool-agnostic docs composables
      useDocsSearch.ts   useDocsDrawer.ts  useDocsToc.ts
      useDocsPagination.ts   useDocsCode.ts
    <tool>/                                # Tool-only composables
      useVisualWeaverPlayground.ts
  config/
    docs.ts                                # DocsShellConfig type + flattenNav()
    <tool>/                                # Tool-only config
      navigation.ts                        #   sidebar tree (single source of truth)
      docs.ts                              #   brand, breadcrumb, CTA, source link, version
  pages/
    HomePage.vue  ToolsPage.vue  NotFoundPage.vue
    <tool>/                                # Tool pages + page registry
      index.ts                             #   { 'vw-*': () => import('./Page.vue') }
      Overview.vue  Install.vue  …         #   18 Visual Weaver pages
  utils/
    icons.ts                               # Font Awesome brand/solid/regular class resolver
    codeTheme.ts                           # highlight.js registration + language detection
```

### Adding another tool

A new tool inherits the whole design system for free: load nothing, write no tokens.

1. **Pages** — `src/pages/<tool>/` with an `index.ts` registry (`{ 'ab-page': () => import('./Page.vue') }`).
2. **Docs** (optional) — `src/config/<tool>/navigation.ts` (sidebar tree) and
   `src/config/<tool>/docs.ts` (`DocsShellConfig`: brand, breadcrumb, CTA, source, version), then a
   one-file `src/components/<tool>/DocsLayout.vue`:

```vue
<script setup lang="ts">
import DocsShell from '@/components/docs/DocsShell.vue'
import { jsonFormatterDocs } from '@/config/json_formatter/docs'
import '@/styles/json_formatter/theme.css'
</script>

<template>
  <DocsShell :config="jsonFormatterDocs" />
</template>
```

3. **Routes** — mount that layout as a parent route with `meta: { docsShell: true }`; the app chrome
   steps aside automatically. Mark it in `src/pages/ToolsPage.vue`.
4. **Styles** — only what is genuinely new goes in `src/styles/<tool>/`. Anything reusable belongs
   in `base.css` (primitives) or `docs.css` (shell).

### Design system

| Layer       | File                | What it gives you                                                                                                                                                                                                                                                                                          |
| ----------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tokens      | `styles/tokens.css` | `--ke-color-*`, `--ke-shadow-*`, `--ke-radius-*`, `--ke-font-*`, `--ke-dur`, `--ke-ease`, `--ke-topbar-h`, `--ke-sidebar-w`, `--ke-scrim`. Light + dark in one place, keyed off `<html data-theme>`                                                                                                        |
| Primitives  | `styles/base.css`   | `.ke-btn` (`-primary`, `-quiet`, `-sm`), `.ke-icon-btn`, `.ke-badge`, `.ke-seg`, `.ke-switch` + `.ke-switch-track`, `.ke-range`, `.ke-input`, `.ke-callout` (`is-info/-tip/-warn/-danger`), `.ke-cards` + `.ke-card` + `.ke-card-icon`, `.ke-scrim`, `.ke-sr-only`, `.sk` skeletons, `.page-*` transitions |
| Docs shell  | `styles/docs.css`   | Everything the docs pages use: `.docs-topbar`, `.docs-sidebar`, `.docs-page` prose (guarded for embedded editors), `.docs-hero*` + `.docs-install*` (tool landing hero), `.code-tabs` / `.copy-btn`, `.docs-table-wrap`, `.docs-prevnext`, `.docs-page-foot`, hljs palette                                 |
| Components  | `components/docs/`  | `DocsShell.vue`, `CodeTabs.vue`, `CodeBlock.vue`, `InstallCommand.vue`                                                                                                                                                                                                                                     |
| Composables | `composables/`      | `useTheme`, `useDrawer`, and `docs/useDocs{Search,Drawer,Toc,Pagination,Code}`                                                                                                                                                                                                                             |
| Config      | `config/docs.ts`    | `DocsShellConfig`, `flattenNav()`                                                                                                                                                                                                                                                                          |

To restyle the whole site (including every future tool) change a token in `tokens.css` — nothing else
needs touching.

### Opting out of the docs shell's defaults

Any element inside `.docs-page` keeps its own styling when marked `data-ke-island`; prose rules
(`h2`, `p`, `pre`, `table`, `code`, links) skip it and its subtree, so an embedded editor, widget or
preview is never restyled by the docs typography. `data-ke-toc-skip` keeps a panel's headings out of
the "On this page" rail, `data-ke-wide` spans the content area and drops the rail column for as long
as the marked section is on screen, and `data-ke-code-skip` tells the highlighter a container brings
its own copy button.

The slot itself — `.docs-slot`, the routed page — is `width: 100%` of the content column; there is no
measure cap on `.docs-page`. Prose paragraphs and lists cap themselves at `78ch` so a long line never
runs the full width of an ultrawide window, while code blocks, tables, cards and hero sections take
the whole column.

### A tool landing page: hero first, then the live thing

The pattern every tool's Introduction page follows (see `pages/visual_weaver/Overview.vue`):

1. **Hero** — `<section class="docs-hero" data-ke-island data-ke-toc-skip>` with a
   `.docs-hero-badge`, an `<h1>` (a `.docs-hero-grad` span for the gradient line), a `.docs-lead`,
   `.docs-hero-actions` and `<InstallCommand command="npm install <tool>" />`. `data-ke-island`
   keeps the docs prose rules out of it.
2. **The live surface** — the newest tool's own embedded widget, above any prose. For Visual Weaver
   that is `<PlaygroundStage />`, which can be rendered solo or with a settings panel in its
   `panel` slot (`Playground.vue` adds `<PlaygroundPanel />`). The stage runs the composable once
   and provides it, so a panel renders in the slot and drives the same instance.
3. **The reference prose** — the long-form sections, unchanged.

### Logos and icons

Logo images live in `public/` and are referenced by absolute path, so they work in dev, preview and
production without an import:

| File                         | Use                                                                          |
| ---------------------------- | ---------------------------------------------------------------------------- |
| `kehem-it-logo.webp`         | KEHEM IT site mark — the app-chrome brand (`App.vue`)                        |
| `visual-weaver-logo.png`     | Visual Weaver mark, full size (1131px) — the master file                     |
| `visual-weaver-logo-256.png` | The same mark resized for the UI — docs brand, catalogue, Home feature + art |
| `favicon-32/192/512.png`     | Favicon set cropped from the KEHEM IT logo (links in `index.html`)           |
| `apple-touch-icon.png`       | iOS home-screen icon, opaque background                                      |

The docs brand takes its mark from config: set `brand.logo` to a path under `public/` and the shell
renders the image instead of the Font Awesome tile (`icon` / `iconClass` stay as the fallback):

```ts
brand: { name: 'Visual Weaver', logo: '/visual-weaver-logo-256.png', icon: 'wand-magic-sparkles' }
```

A tool's logo is repeated wherever the tool is listed — `logo` in `ToolsPage.vue`'s `tools` array and
in `HomePage.vue`'s `features` — rendered with `object-fit: contain` in the same square the icon
tile used.

`vercel.json` keeps the asset names out of the SPA rewrite (`/((?!assets/|favicon|apple-touch-icon|
kehem-it-logo|visual-weaver-logo).*)`), so adding a new `public/` image means extending that list.

Font Awesome 6 Pro is loaded once in `index.html` from the hosted kit
(`https://surajit-singha-sisir.github.io/FontAwesome-6-Pro/css/all.css`). That single
stylesheet bundles the solid, regular, light, thin, duotone, sharp and brand families, so no
other Font Awesome stylesheet is needed. Use `iconClass('npm')` from `src/utils/icons.ts` — brand
logos need `fa-brands`, everything else is `fa-solid`.

## Adding a route

1. Create a page in `src/pages/`, e.g. `src/pages/JsonFormatterPage.vue`.
2. Register it in `src/router/index.ts`:

```ts
{
  path: '/tools/json-formatter',
  name: 'json-formatter',
  component: () => import('@/pages/JsonFormatterPage.vue'),
  meta: { title: 'JSON Formatter' },
}
```

The `@` alias points at `src/`. Route `meta.title` is applied to `document.title` automatically.

## License

[MIT](LICENSE) © KEHEM IT

## Deploying to Vercel

**Live at https://tools.kehem.com** — see [DEPLOYMENT.md](DEPLOYMENT.md) for URLs, the
Vercel project details and the assigned domains.

The project is pre-configured for Vercel via `vercel.json`:

| Setting          | Value                                             |
| ---------------- | ------------------------------------------------- |
| Framework preset | Vite                                              |
| Install command  | `npm ci`                                          |
| Build command    | `npm run build` (`vue-tsc --build && vite build`) |
| Output directory | `dist`                                            |
| Node version     | 22 (`.nvmrc`)                                     |

Client-side routing is handled by a catch-all rewrite to `/index.html`, so deep links like
`/tools` resolve to the SPA instead of a 404. Hashed assets under `/assets/*` are served
with `Cache-Control: public, max-age=31536000, immutable`; all responses get
`X-Content-Type-Options`, `Referrer-Policy` and `X-Frame-Options`.

> **Do not add `"cleanUrls": true` to `vercel.json`.** With clean URLs enabled, `/index.html`
> stops being a servable path and 308-redirects to `/`, so a rewrite targeting `/index.html`
> falls through to a 404 and every deep link breaks on hard load. If you ever need clean URLs,
> change the rewrite destination to `/` at the same time. See
> [Vercel's Vite guide](https://vercel.com/docs/frameworks/frontend/vite) and
> [this Vercel KB entry](https://vercel.com/kb/guide/why-is-my-deployed-project-giving-404).

### Environment variables

Set these in the Vercel project (Production, Preview and Development):

| Name             | Required | Example          |
| ---------------- | -------- | ---------------- |
| `VITE_APP_TITLE` | No       | `KEHEM IT Tools` |

Only variables prefixed with `VITE_` are exposed to the client bundle — never put secrets in them.

### How deploys run

The Vercel project `kehem_it_tools` is linked to `KEHEM-IT/KEHEM_IT_tools` (production branch `main`).
Pushing to `main` produces a production deployment; pull requests get preview deployments.
