# CLAUDE.md

Guidance for Claude Code (claude.ai/code) in this repository. It is a summary: details live in
[`docs/`](docs/README.md).

## What this is

Scrum Poker: a planning-poker app for teams.

| | Location | Status | Docs |
|---|---|---|---|
| React app | repo root | Minimal skeleton (Vite + React 19), deployed to GitHub Pages and the home lab S3 | [docs/app.md](docs/app.md), [docs/deploy.md](docs/deploy.md) |
| AngularJS version | `old/` | Complete (Firebase), frozen | [docs/legacy-angularjs.md](docs/legacy-angularjs.md) |

## Commands (repo root)

`npm install`, `npm run dev`, `npm run build`, `npm run check:changelog`. No tests or linter.

## Rules

- **Language** ([docs/language.md](docs/language.md)): everything in the repository is in English
  (code, UI text, docs, CHANGELOG, commit and tag messages). Talk with the human in English or
  Spanish, following their language. Exceptions: the frozen `old/` source and its Firestore names,
  and history before `v0.4.0`.
- **Comments** ([docs/comments.md](docs/comments.md)): almost none. Only for a fact the code
  cannot say and a reader would undo by "fixing" it; never what the code says, headers,
  commented-out code, docstrings, or anything that goes stale (counts, file references, versions).
- **Modular documentation** ([docs/documentation.md](docs/documentation.md)): `CLAUDE.md` and
  `README.md` are short and link to `docs/`. Each topic goes in its own `docs/<topic>.md`, listed
  in [docs/README.md](docs/README.md). Do not duplicate content; update docs in the same commit as
  the code.
- **Semantic versioning and CHANGELOG** ([docs/versioning.md](docs/versioning.md)): every
  relevant change is recorded under `## [Unreleased]` in `CHANGELOG.md` in the same commit. The
  version lives in `package.json`; every released version gets an annotated `vX.Y.Z` tag.
- **Mobile first** ([docs/ui.md](docs/ui.md)): base styles for phones and `min-width` for larger
  screens; on the web, keep proportions (capped content width, cards with `aspect-ratio`, more
  columns instead of bigger elements).
- **Minimal dependencies**: do not add a dependency without an explicit reason.
- **No secrets in the repo** (it is public): see [docs/security.md](docs/security.md). The Firebase
  web config is not a secret.
- `old/` is frozen: only fixes that keep it running.
