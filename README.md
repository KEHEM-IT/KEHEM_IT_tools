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
