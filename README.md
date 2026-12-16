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

Headings inside `.visual-weaver`, `.pg-mount` and `.docs-callout` are ignored by the on-this-page
rail automatically.

## Structure

Feature folders are per tool, so a second tool never collides with Visual Weaver's files. Each
tool gets the same five folders — `pages/`, `components/`, `composables/`, `config/` and
`styles/` — named after it in `snake_case`.

```
src/
  main.ts                                  # App bootstrap: creates app, installs router, mounts
  App.vue                                  # Two shells: plain app chrome, or the full-bleed docs shell
  router/index.ts                          # Route table + document title hook
  pages/
    HomePage.vue                           # /
    ToolsPage.vue                          # /tools
    NotFoundPage.vue                       # catch-all
    visual_weaver/
      index.ts                             # { 'vw-*': () => import('./Page.vue') } — the page registry
      Overview.vue                         # /tools/visual-weaver
      Install.vue
      QuickStart.vue
      Playground.vue                       # Live editor wired to a settings panel
      Toolbars.vue   Settings.vue   Api.vue   Math.vue
      Media.vue      Citations.vue  Lite.vue  Styling.vue
      Frameworks.vue Wordpress.vue  Python.vue
      Security.vue   Troubleshooting.vue  Changelog.vue
  components/
    layout/
      SkeletonHome.vue                     # Loading placeholders for the app chrome pages
      SkeletonTools.vue
    visual_weaver/
      DocsLayout.vue                       # Docs shell: topbar, sidebar, search, TOC, prev/next
      CodeTabs.vue                         # Accessible tabbed code block with a copy button
      CodeBlock.vue                        # Highlighted block with a copy button
  composables/
    useTheme.ts                            # Global light/dark theme (shared by every page)
    visual_weaver/
      useVisualWeaverPlayground.ts         # Playground state: options, rebuild vs setOptions, snippet
      useDocsSearch.ts                     # Search query, results, `/` and Ctrl+K shortcut
      useDocsDrawer.ts                     # Mobile sidebar drawer: open state, scrim, scroll lock
      useDocsToc.ts                        # "On this page" rail via IntersectionObserver
      useDocsPagination.ts                 # Prev/next links + transition direction
      useDocsCode.ts                       # Highlight + copy button injection for plain <pre>
  config/
    visual_weaver/
      navigation.ts                        # Single source of truth for the docs navigation
  styles/
    main.css                               # Global tokens, skeletons, page transitions
    visual_weaver/
      theme.css                            # Docs shell design system (shared by all 18 pages)
      playground.css                       # Playground-only layout (imported by Playground.vue)
  utils/
    icons.ts                               # Font Awesome brand/solid/regular class resolver
    codeTheme.ts                           # highlight.js registration + language detection
```

### Adding another tool

Say the next tool is a JSON formatter. Create the same five folders and register it:

```
src/pages/JsonFormatterPage.vue            or  src/pages/visual_weaver/… for a docs tool
src/pages/json_formatter/index.ts          # page registry
src/components/json_formatter/             # tool-specific components
src/composables/json_formatter/            # tool-specific composables
src/config/json_formatter/navigation.ts    # sidebar entries (if it has docs)
src/styles/json_formatter/theme.css        # tool-specific styles
```

Then add a `tools` entry in `src/pages/ToolsPage.vue` and the route in `src/router/index.ts` — a
plain tool is a single route, a documented tool can mount its own `DocsLayout`-style shell with
the shared docs composables (`useDocsSearch`, `useDocsDrawer`, `useDocsToc`, `useDocsPagination`,
`useDocsCode`) pointed at its own `config/<tool>/navigation.ts`.

### Icons

Font Awesome 6 Pro is loaded once in `index.html` from the hosted kit
(`https://surajit-singha-sisir.github.io/FontAwesome-6-Pro/css/all.css`). That single
stylesheet bundles the solid, regular, light, thin, duotone, sharp and brand families, so no
other Font Awesome stylesheet is needed. Icons are referenced as
`<i class="fa-solid fa-<name>">`.

### Docs styling rule

`src/styles/visual_weaver/theme.css` guards its typography with `:not(.visual-weaver *)` so the documentation's
`h2`, `p`, `pre`, `table` and link styles never leak into the mounted editor or its content.
When adding a rule for a bare element inside `.docs-page`, add the same guard.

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
