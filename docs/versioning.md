# Versioning and CHANGELOG

## Versions

- The project uses [Semantic Versioning](https://semver.org/) (`MAJOR.MINOR.PATCH`).
- The source of truth is `version` in `package.json` (the app shows it on screen).
- While the version is `0.x`, a breaking change bumps MINOR and a compatible one bumps PATCH.
  `1.0.0` will be released when the app is usable end to end.
- `old/` (AngularJS) has no version of its own: it is frozen and its changes are recorded in the
  root CHANGELOG. Its `old/package.json` keeps its original name and version.

## CHANGELOG

- [`CHANGELOG.md`](../CHANGELOG.md) follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
- Every user-visible, dependency or deployment change is recorded under `## [Unreleased]` in the
  same commit, under `Added`, `Changed`, `Deprecated`, `Removed`, `Fixed` or `Security`. Breaking
  changes are marked with **BREAKING:**.
- `npm run check:changelog` (and the deploy workflow) fails if the version in `package.json` has
  no section in the CHANGELOG.

## Releasing a version

1. Choose the new version from the changes under `[Unreleased]`.
2. Rename `## [Unreleased]` to `## [X.Y.Z] - YYYY-MM-DD` and leave an empty `## [Unreleased]`
   above it.
3. Update the comparison links at the bottom of the CHANGELOG.
4. `npm version X.Y.Z --no-git-tag-version` (updates `package.json` and `package-lock.json`).
5. Commit `Release X.Y.Z` and an annotated tag: `git tag -a vX.Y.Z -m "vX.Y.Z"`.
6. `git push --follow-tags`.

## Retroactive versions

Versions before `0.4.0` were assigned afterwards, on existing commits:

| Tag | Commit | Date | Milestone |
|---|---|---|---|
| `v0.1.0` | `f4c3a12` | 2018-09-11 | Complete AngularJS app |
| `v0.2.0` | `55d6e6d` | 2019-07-17 | Last commit of the React (CRA) rewrite |
| `v0.2.1` | `dfeb959` | 2022-04-11 | Dependabot security updates |
| `v0.3.0` | `da02f8c` | 2026-12-06 | New Firebase project, `old/` fixes, bower → npm |
