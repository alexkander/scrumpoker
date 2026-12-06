# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Scrum Cards: a planning-poker app for teams ("equipos"), backed by Firebase (Google sign-in + Firestore). The repo holds **two independent implementations of the same app**, written in 2018:

| | Location | Stack | Status |
|---|---|---|---|
| React version | repo root (`src/`, `public/`) | Create React App 2.1.1, React 16, Redux, antd 3, Firebase JS SDK 5 | Unfinished: only login, team list, create/edit/delete team, view members |
| AngularJS version | `old/` | AngularJS 1.5, gulp 3, webpack 1 (via gulp-webpack), Cordova | Complete: also has voting, results, add/remove members |

Both point to the same Firebase project (`scrum-cards-ebd50`); config lives in `src/utils/firebaseConfig.js` and `old/src/modules/app/app.js` — change both together. UI text, identifiers (`equipo`, `votacion`, `integrante`) and commit messages are in Spanish.

There are no tests in either version (`npm test` in the root only runs the CRA test runner with no test files).

## Running the apps

Both toolchains are too old for current Node; run them in Docker with an old Node image. The repo's `node_modules` are not installed, so work on a copy or install inside a container.

**React (root)** — Node 14:
```sh
docker run --rm -v "$PWD":/app -w /app node:14 sh -c "npm ci --ignore-scripts && npm install --no-save --ignore-scripts node-sass@4.14.1 && npm rebuild node-sass"
docker run -d -p 3000:3000 -e BROWSER=none -e CI=true -e SKIP_PREFLIGHT_CHECK=true -v "$PWD":/app -w /app node:14 npm start
```
- `--ignore-scripts` skips `grpc` (a native Node-only dependency of Firebase 5 that does not compile on modern toolchains and is not needed in the browser).
- `package.json` pins `node-sass ^7.0.0` (a Dependabot bump), but `react-scripts 2.1.1` requires `node-sass ^4` — the build fails with "Node Sass version 7.0.0 is incompatible with ^4.0.0" unless 4.x is installed as above.
- Lint: ESLint airbnb config in `.eslintrc.js` (runs through CRA during `npm start`/`npm run build`).

**AngularJS (`old/`)** — Node 10:
```sh
cd old
docker run --rm --user 1000:1000 -e HOME=/tmp -v "$PWD":/app -w /app node:10 sh -c "npm install && npm run prepare-dev"
docker run -d -p 3001:3000 --user 1000:1000 -e HOME=/tmp -v "$PWD":/app -w /app node:10 npm start
```
- npm scripts wrap the gulp tasks (see also `old/README.md`): `npm run prepare-dev` = `gulp prepare` (clean build into `.tmp/`), `npm start` = `gulp server` (watch + BrowserSync serving `.tmp/` on container port 3000), `npm run build` = `gulp dist` (production build into `dist/`), `gulp server:dist`.
- Browser libraries (angular, firebase, firebaseui, bootstrap, jquery…) are npm dependencies, previously bower — there is no bower anymore. They are referenced by hand from `old/src/index.html` as `node_modules/...` paths, in load order: adding a library means adding its `<script>`/`<link>` there. The dev server maps `/node_modules`; `gulp dist` bundles them into `dist/js/vendor-*.js` / `dist/css/vendor-*.css` via useref (`searchPath: ['.tmp', '.']`). Sass resolves `@import "bootstrap/..."` from `node_modules`.
- Cordova (`gulp dist` → `www/`, `cordova run android`) is the original mobile target; not needed for the web version.

## Architecture

### Firestore data model (shared by both versions)
- `usuarios/{uid}` — `{uid, email, photoURL, displayName}`, upserted (`merge: true`) on every login.
- `equipos/{id}` — `{nombre, _roles: {[uid]: 'owner' | 'integrante'}, votacion: <votos doc id> | false}`. Team membership is the `_roles` map; team lists are queried with `where('_roles.<uid>', '>', '')`.
- `votos/{id}` — one doc per voting round: `{equipoId, votos: {[uid]: value | false}, cerrada, avg, sum, count, countVotos, countInfinite, countNose, countNoVoto}`. `false` = has not voted; `-1` = ∞, `-2` = "no sé". The owner closes the round, which writes the computed stats into the same doc.

All screens subscribe with `onSnapshot` and must unsubscribe on teardown (`$scope.$on('$destroy')` in AngularJS; `AppFirebaseComponent` / `addUnsubscribe` in React).

### React version
- `src/App.js` initializes Firebase, listens to `onAuthStateChanged`, stores the user in Redux (`src/stores/main.js`: a single reducer with `user`, `isLogged`, `isUserLoaded`; `setUser` lives in the initial state) and chooses between loading screen, `ScreenLanding`, or a `HashRouter` with `/` (team list) and `/equipo/:equipoId` (team detail).
- `screens/` are route-level containers; `components/` hold the Firestore-subscribed views. Styling is inline style objects built from `src/utils/styles.js` (`colors`, `cls`) plus antd components; global SCSS in `src/*.scss`.

### AngularJS version (`old/src/`)
- Each feature is a module under `modules/<name>/` with `<name>.js` (ui-router state + controller), `.html` template and `.scss`. gulp compiles each module's JS with webpack/Babel into `.tmp/modules/`, compiles templates into `partials.js` (angular-templatecache), and injects the module files into `index.html` (gulp-inject, task `inject`).
- `modules/app/app.js`: root `AppCtrl` (auth state, `loginGoogle` via `signInWithPopup`, sign-out, user upsert). Child controllers reach it through `$scope.$parent.AppCtrl.currentUserPromise`.
- `modules/firebase/firebase.js`: Angular services wrapping the global `firebase` and `firestore`, plus a FirebaseUI widget directive that is no longer used on the landing page.
- `modules/equipo-item/` contains all the voting logic and member management.
- Firebase callbacks run outside AngularJS's digest; wrap state changes in `$timeout`/`$applyAsync` or the view will not update.

## Known pitfalls
- Do not reintroduce a global click handler that stops `PointerEvent`s (an old "ng-click exec twice" fix in `old/src/index.html`): modern browsers deliver every click as a `PointerEvent`, so it disables every `ng-click`.
- Do not use FirebaseUI's redirect flow / `signInWithRedirect`: it fails on browsers that partition third-party storage (app on `localhost`, auth on `firebaseapp.com`). Both versions use `signInWithPopup`.
- Google sign-in only works from domains listed in Firebase Authentication → authorized domains (`localhost` by default).
