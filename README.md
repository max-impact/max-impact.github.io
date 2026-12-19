# max-impact.github.io

Next.js (App Router) + Tailwind CSS v4 + Vitest. Requires Node >= 22.12 (see `.nvmrc`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server at http://localhost:3000 **with hot reloading** |
| `npm test` | Run Vitest once (`npm run test:watch` to watch) |
| `npm run build` | Static export to `out/` (what GitHub Pages serves) |
| `npm run preview` | Build, then serve `out/` locally. Static, so no hot reloading |
| `npm run sync` | Pull the Google Sheet into `data/companies.json` (commit the result) |

## Deployment

Pushes to `main` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): typecheck, test, `npm run build`, then publish `out/` to GitHub Pages. Pull requests into `main` run the same checks without deploying. Requires **Settings → Pages → Source: GitHub Actions**.
