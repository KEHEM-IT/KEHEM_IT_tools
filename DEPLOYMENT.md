# Deployment

Where this project lives and where it is served.

## URLs

| Purpose                  | URL                                                                     |
| ------------------------ | ----------------------------------------------------------------------- |
| **Production (primary)** | https://tools.kehem.com                                                 |
| Production alias         | https://kehemittools.vercel.app                                         |
| Branch alias (`main`)    | https://kehemittools-git-main-surajit-singha-sisirs-projects.vercel.app |
| Vercel dashboard         | https://vercel.com/surajit-singha-sisirs-projects/kehem_it_tools        |
| GitHub repository        | https://github.com/KEHEM-IT/KEHEM_IT_tools                              |

`tools.kehem.com` and `kehemittools.vercel.app` both serve the same latest production
deployment. `http://` requests are 308-redirected to `https://`.

## Vercel project

| Field             | Value                                                              |
| ----------------- | ------------------------------------------------------------------ |
| Project name      | `kehem_it_tools`                                                   |
| Project ID        | `prj_VsbQnpXnBIccVFPrsl8YehCnJvxE`                                 |
| Team              | `surajit-singha-sisirs-projects` (`team_5plbhugbgUiDUeDJWevmYdKf`) |
| Git source        | `KEHEM-IT/KEHEM_IT_tools` (repo id `1499232633`)                   |
| Production branch | `main`                                                             |
| Framework preset  | Vite                                                               |
| Install command   | `npm ci`                                                           |
| Build command     | `npm run build`                                                    |
| Output directory  | `dist`                                                             |
| Node version      | 26.x                                                               |

## Domains

| Domain                    | Notes                                                        |
| ------------------------- | ------------------------------------------------------------ |
| `tools.kehem.com`         | Subdomain of `kehem.com`, assigned to this project, verified |
| `kehemittools.vercel.app` | Automatic Vercel production alias                            |

DNS for the apex `kehem.com` stays wherever it is — only the `tools` subdomain points
at Vercel.

## Deploys

Every push to `main` triggers a production deployment automatically and is promoted to the
domains above. Pull requests get preview deployments. Routing for client-side pages comes
from the catch-all rewrite in `vercel.json` — see the note in `README.md` before changing
`cleanUrls`.

## Environment variables

Set in the Vercel project for Production, Preview and Development:

| Name             | Required | Example          |
| ---------------- | -------- | ---------------- |
| `VITE_APP_TITLE` | No       | `KEHEM IT Tools` |

Only `VITE_`-prefixed variables reach the client bundle; never put secrets in them.
