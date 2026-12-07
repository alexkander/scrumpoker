# AngularJS version (`old/`)

Original, complete implementation (2018): login, teams, members, voting rounds and results.
AngularJS 1.5, gulp 3, webpack 1 (through gulp-webpack), Cordova. It is **frozen**: only fixes
that keep it running. It is not deployed, and Dependabot does not open pull requests for it (see
[security.md](security.md#dependency-updates)). Its code, identifiers and UI are in
Spanish and stay that way (see [language.md](language.md)). Its UI still shows the app's
original name, Scrum Cards.

It uses Firebase (project `scrum-cards-ebd50`, configured in `old/src/modules/app/app.js`) with
the data model in [firestore-data-model.md](firestore-data-model.md). The Firestore security rules
are copied in `old/firestore.rules` (see [security.md](security.md#firestore-rules)). It has no
tests.

## Running it (Docker, Node 10)

```sh
cd old
docker run --rm --user 1000:1000 -e HOME=/tmp -v "$PWD":/app -w /app node:10 sh -c "npm install && npm run prepare-dev"
docker run -d -p 3001:3000 --user 1000:1000 -e HOME=/tmp -v "$PWD":/app -w /app node:10 npm start
```

- npm scripts wrap the gulp tasks (see also `old/README.md`): `npm run prepare-dev` =
  `gulp prepare` (clean build into `.tmp/`), `npm start` = `gulp server` (watch + BrowserSync
  serving `.tmp/` on container port 3000), `npm run build` = `gulp dist` (production build into
  `dist/`), `gulp server:dist`.
- Browser libraries (angular, firebase, firebaseui, bootstrap, jquery…) are npm dependencies
  (previously bower). They are referenced by hand from `old/src/index.html` as `node_modules/...`
  paths, in load order: adding a library means adding its `<script>`/`<link>` there. The dev
  server maps `/node_modules`; `gulp dist` bundles them into `dist/js/vendor-*.js` /
  `dist/css/vendor-*.css` via useref (`searchPath: ['.tmp', '.']`). Sass resolves
  `@import "bootstrap/..."` from `node_modules`.
- Cordova (`gulp dist` → `www/`, `cordova run android`) was the original mobile target; it is not
  needed for the web version.

## Architecture (`old/src/`)

- Each feature is a module under `modules/<name>/` with `<name>.js` (ui-router state +
  controller), an `.html` template and `.scss`. gulp compiles each module's JS with
  webpack/Babel into `.tmp/modules/`, templates into `partials.js` (angular-templatecache), and
  injects the module files into `index.html` (gulp-inject, task `inject`).
- `modules/app/app.js`: root `AppCtrl` (auth state, `loginGoogle` via `signInWithPopup`, sign-out,
  user upsert). Child controllers reach it through `$scope.$parent.AppCtrl.currentUserPromise`.
- `modules/firebase/firebase.js`: Angular services wrapping the global `firebase` and
  `firestore`, plus a FirebaseUI widget directive that is no longer used.
- `modules/equipo-item/`: all the voting logic and member management.
- Firebase callbacks run outside AngularJS's digest: wrap state changes in
  `$timeout`/`$applyAsync` or the view will not update.
- Every screen subscribes with `onSnapshot` and must unsubscribe in `$scope.$on('$destroy')`.

## Known pitfalls

- Do not reintroduce a global click handler that stops `PointerEvent`s (an old "ng-click exec
  twice" fix in `old/src/index.html`): modern browsers deliver every click as a `PointerEvent`, so
  it disables every `ng-click`.
- Do not use FirebaseUI's redirect flow / `signInWithRedirect`: it fails on browsers that
  partition third-party storage (app on `localhost`, auth on `firebaseapp.com`).
- Google sign-in only works from domains listed in Firebase Authentication → Authorized domains
  (`localhost` by default).
