# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this
project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
Project rules: [docs/versioning.md](docs/versioning.md).

## [Unreleased]

### Added
- Dependabot configuration for the root app's npm dependencies, excluding the frozen `old/`.
- Deployment to the home lab S3 bucket (Garage) at <https://alexkander.dev/scrumpoker/>, with
  `scripts/deploy-s3.sh`, and a `404.html` page, mirroring eclipse-weather.
- MIT license (`LICENSE`, `license` field in `package.json`).
- Copy of the Firestore security rules in `old/firestore.rules`, documented in
  [docs/security.md](docs/security.md#firestore-rules).
- Mobile-first design guide with proportions for the web version ([docs/ui.md](docs/ui.md)).
- Rules for code comments ([docs/comments.md](docs/comments.md)) and for the language of the
  repository and of agent communication ([docs/language.md](docs/language.md)).

### Changed
- GitHub Pages workflow renamed to `pages.yml` and aligned with eclipse-weather (Node 24,
  current action versions, deployments not cancelled).
- The app is renamed from Scrum Cards to Scrum Poker (page title, heading, favicon and package
  name). The GitHub repository moves from `lab-scrumcards` to `scrumpoker`, and the GitHub Pages
  URL with it. The frozen `old/` UI keeps the original name.
- The repository is now in English: documentation, CHANGELOG, `old/README.md`, script messages
  and the page language. The `old/` source keeps its Spanish code and Firestore names.
- Comments removed from code and configuration files to follow the comment rule.

### Security
- Stricter Firestore rules (published in the Firebase console): teams and voting rounds are
  only visible to their members, only the owner manages them, and each member can only change
  their own vote while the round is open. Profile searches return at most 5 results.

## [0.4.0] - 2026-12-06

### Added
- New React app skeleton at the repo root: Vite + React 19, with no other dependencies.
- Automatic deployment to GitHub Pages with GitHub Actions.
- Semantic versioning and this CHANGELOG, with retroactive tags `v0.1.0`–`v0.3.0`.
- Modular documentation in `docs/`, linked from `README.md` and `CLAUDE.md`.
- Check that `CHANGELOG.md` has an entry for the version in `package.json`
  (`npm run check:changelog`).

### Removed
- **BREAKING:** The previous React app (Create React App 2, Redux, antd 3, Firebase 5): login,
  team listing and editing, and members. It remains in the git history (tag `v0.3.0`).

## [0.3.0] - 2026-12-06

### Changed
- Firebase configuration points to the new project `scrum-cards-ebd50` (the previous one no
  longer exists).
- AngularJS version (`old/`): browser libraries move from bower to npm.

### Fixed
- AngularJS version: Google sign-in (uses `signInWithPopup` instead of FirebaseUI's redirect
  flow) and `ng-click`, which a global patch was blocking.
- AngularJS version: installing dependencies with Node 10.

## [0.2.1] - 2022-04-11

### Security
- Updated vulnerable dependencies (Dependabot): axios, node-sass, ws, follow-redirects,
  url-parse, moment and lodash.

## [0.2.0] - 2019-07-17

### Added
- React rewrite (Create React App, Redux, antd): Google sign-in, listing, creating, editing and
  deleting teams, and a members view. Incomplete: no voting.

### Changed
- The AngularJS version moves to `old/`.

## [0.1.0] - 2018-09-11

### Added
- First version, in AngularJS + Firebase (Firestore), packageable with Cordova: Google sign-in,
  teams, members, planning-poker voting rounds and results (average, ∞, "don't know", who did not
  vote).

[Unreleased]: https://github.com/alexkander/scrumpoker/compare/v0.4.0...HEAD
[0.4.0]: https://github.com/alexkander/scrumpoker/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/alexkander/scrumpoker/compare/v0.2.1...v0.3.0
[0.2.1]: https://github.com/alexkander/scrumpoker/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/alexkander/scrumpoker/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/alexkander/scrumpoker/releases/tag/v0.1.0
