# React app (repo root)

Minimal skeleton of the new version of Scrum Poker (since `v0.4.0`). It has no features yet: it
shows the name and the version.

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) 19.
- Dependencies: only `react` and `react-dom`; dev dependencies: `vite` and `@vitejs/plugin-react`.
  Adding a dependency is an explicit decision: justify it in the commit and in the CHANGELOG.
- Node `>=20.19` (required by Vite).

## Layout

```
index.html          Vite entry point
vite.config.js      relative base (GitHub Pages) and __APP_VERSION__ injection
public/             static files copied as is (favicon)
src/main.jsx        mounts <App /> into #root
src/App.jsx         root component
src/index.css       global styles
scripts/            dependency-free maintenance scripts (e.g. check-changelog.js)
```

`__APP_VERSION__` is the `version` from `package.json`, injected at build time by `vite.config.js`.

## Commands

```sh
npm install
npm run dev              # dev server at http://localhost:5173
npm run build            # production build in dist/
npm run preview          # serves dist/ locally
npm run check:changelog  # checks that CHANGELOG.md has the current version
```

There are no tests or linter yet.
