# Deployment to GitHub Pages

[`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) deploys on every push to
`master` (or manually with *Run workflow*):

1. `npm ci`
2. `npm run check:changelog`
3. `npm run build` → `dist/`
4. Publishes `dist/` with `actions/deploy-pages`.

URL: `https://alexkander.github.io/lab-scrumcards/`

## One-time setup

- *Settings → Pages → Build and deployment → Source*: **GitHub Actions**.
- On a free plan, Pages requires the repository to be public.

`vite.config.js` uses `base: './'`, so the build works under `/lab-scrumcards/` without
configuring the repository name. If a router is added, use hash routes (`#/...`) or a
`404.html`, because Pages does not rewrite paths to `index.html`.

Only the root app is deployed; `old/` is not published.
