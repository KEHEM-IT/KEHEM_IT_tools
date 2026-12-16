# KEHEM IT Tools

Vue 3 + TypeScript + Vue Router base project (Vite).

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server (http://localhost:5173) |
| `npm run build` | Type-check with `vue-tsc`, then build for production |
| `npm run preview` | Preview the production build locally |
| `npm run type-check` | Run `vue-tsc` only |

## Structure

```
src/
  main.ts            # App bootstrap: creates app, installs router, mounts
  App.vue            # Shell layout with header nav and <RouterView>
  router/index.ts    # Route table + document title hook
  views/             # Route-level components
  assets/main.css    # Global styles / CSS variables
```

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

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Install command | `npm ci` |
| Build command | `npm run build` (`vue-tsc --build && vite build`) |
| Output directory | `dist` |
| Node version | 22 (`.nvmrc`) |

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

| Name | Required | Example |
| --- | --- | --- |
| `VITE_APP_TITLE` | No | `KEHEM IT Tools` |

Only variables prefixed with `VITE_` are exposed to the client bundle — never put secrets in them.

### How deploys run

The Vercel project `kehem_it_tools` is linked to `KEHEM-IT/KEHEM_IT_tools` (production branch `main`).
Pushing to `main` produces a production deployment; pull requests get preview deployments.

