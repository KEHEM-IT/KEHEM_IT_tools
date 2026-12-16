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
design from the upstream Visual Weaver site — see `src/docs/`.

Theming is global: `<html data-theme="light|dark">` is set before first paint by an inline script
in `index.html` from `localStorage['kehem-theme']`, falling back to `prefers-color-scheme`, and is
kept in sync by `src/composables/useTheme.ts`. The playground editor follows that theme by default
(`theme: 'auto'` in its panel resolves to the site theme).

Adding a documentation page:

1. Create `src/docs/pages/VwSomething.vue` with a `<header>` (eyebrow, `<h1>`, lead) and `<section>` blocks, each starting with an `<h2>`.
2. Add the route under the `/tools/visual-weaver` children in `src/router/index.ts`.
3. Add an entry to `src/docs/navigation.ts` — the sidebar, overview cards, search and previous/next links all read from that array.

Headings inside `.visual-weaver`, `.pg-mount` and `.docs-callout` are ignored by the on-this-page rail automatically.

## Structure

```
src/
  main.ts                    # App bootstrap: creates app, installs router, mounts
  App.vue                    # Two shells: plain app chrome, or the full-bleed docs shell
  router/index.ts            # Route table + document title hook
  views/                     # Route-level components (home, tools, 404)
  assets/main.css            # Global styles / CSS variables for the app chrome
  docs/
    DocsLayout.vue           # Docs shell: topbar, sidebar, search, theme, TOC, prev/next
    navigation.ts            # Single source of truth for the documentation navigation
    theme.css                # Docs design system (scoped so it never reaches into the editor)
    components/
      CodeTabs.vue           # Accessible tabbed code block with a copy button
    pages/
      VwOverview.vue         # /tools/visual-weaver
      VwInstall.vue
      VwQuickStart.vue
      VwPlayground.vue       # Live editor wired to a settings panel
      VwToolbars.vue
      VwSettings.vue
      VwApi.vue
      VwMath.vue
      VwMedia.vue
      VwCitations.vue
      VwLite.vue
      VwStyling.vue
      VwFrameworks.vue
      VwWordpress.vue
      VwPython.vue
      VwSecurity.vue
      VwTroubleshooting.vue
      VwChangelog.vue
```

### Icons

Font Awesome 6 Pro is loaded once in `index.html` from the hosted kit
(`https://surajit-singha-sisir.github.io/FontAwesome-6-Pro/css/all.css`). That single
stylesheet bundles the solid, regular, light, thin, duotone, sharp and brand families, so no
other Font Awesome stylesheet is needed. Icons are referenced as
`<i class="fa-solid fa-<name>">`.

### Docs styling rule

`src/docs/theme.css` guards its typography with `:not(.visual-weaver *)` so the documentation's
`h2`, `p`, `pre`, `table` and link styles never leak into the mounted editor or its content.
When adding a rule for a bare element inside `.docs-page`, add the same guard.

## Adding a route

1. Create a component in `src/views/`, e.g. `src/views/JsonFormatterView.vue`.
2. Register it in `src/router/index.ts`:

```ts
{
  path: '/tools/json-formatter',
  name: 'json-formatter',
  component: () => import('@/views/JsonFormatterView.vue'),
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
