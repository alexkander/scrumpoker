# Versión AngularJS (`old/`)

Implementación original y completa (2018): login, equipos, integrantes, votaciones y resultados.
AngularJS 1.5, gulp 3, webpack 1 (vía gulp-webpack), Cordova. Está **congelada**: solo se
corrigen problemas que impidan ejecutarla. No se despliega en GitHub Pages.

Usa Firebase (proyecto `scrum-cards-ebd50`, configurado en `old/src/modules/app/app.js`) con el
modelo de datos de [firestore-data-model.md](firestore-data-model.md). No tiene tests.

## Ejecutar (Docker, Node 10)

```sh
cd old
docker run --rm --user 1000:1000 -e HOME=/tmp -v "$PWD":/app -w /app node:10 sh -c "npm install && npm run prepare-dev"
docker run -d -p 3001:3000 --user 1000:1000 -e HOME=/tmp -v "$PWD":/app -w /app node:10 npm start
```

- Scripts npm sobre gulp (ver también `old/README.md`): `npm run prepare-dev` = `gulp prepare`
  (build limpio en `.tmp/`), `npm start` = `gulp server` (watch + BrowserSync sirviendo `.tmp/`
  en el puerto 3000 del contenedor), `npm run build` = `gulp dist` (build de producción en
  `dist/`), `gulp server:dist`.
- Las librerías del navegador (angular, firebase, firebaseui, bootstrap, jquery…) son
  dependencias npm (antes bower). Se referencian a mano desde `old/src/index.html` como rutas
  `node_modules/...`, en orden de carga: agregar una librería implica agregar su
  `<script>`/`<link>` ahí. El servidor de desarrollo mapea `/node_modules`; `gulp dist` las empaqueta
  en `dist/js/vendor-*.js` / `dist/css/vendor-*.css` con useref (`searchPath: ['.tmp', '.']`).
  Sass resuelve `@import "bootstrap/..."` desde `node_modules`.
- Cordova (`gulp dist` → `www/`, `cordova run android`) era el destino móvil original; no hace
  falta para la versión web.

## Arquitectura (`old/src/`)

- Cada funcionalidad es un módulo `modules/<nombre>/` con `<nombre>.js` (estado de ui-router +
  controlador), plantilla `.html` y `.scss`. gulp compila el JS de cada módulo con
  webpack/Babel en `.tmp/modules/`, las plantillas en `partials.js` (angular-templatecache), e
  inyecta los archivos en `index.html` (gulp-inject, tarea `inject`).
- `modules/app/app.js`: `AppCtrl` raíz (estado de sesión, `loginGoogle` con
  `signInWithPopup`, cierre de sesión, upsert del usuario). Los controladores hijos lo alcanzan
  con `$scope.$parent.AppCtrl.currentUserPromise`.
- `modules/firebase/firebase.js`: servicios Angular que envuelven los globales `firebase` y
  `firestore`, más una directiva del widget FirebaseUI que ya no se usa.
- `modules/equipo-item/`: toda la lógica de votación y gestión de integrantes.
- Los callbacks de Firebase corren fuera del digest de AngularJS: envolver los cambios de estado
  en `$timeout`/`$applyAsync` o la vista no se actualiza.
- Toda pantalla se suscribe con `onSnapshot` y debe desuscribirse en `$scope.$on('$destroy')`.

## Problemas conocidos

- No reintroducir un handler global de click que detenga `PointerEvent`s (un viejo parche
  "ng-click exec twice" en `old/src/index.html`): los navegadores actuales envían todo click como
  `PointerEvent`, así que desactiva todos los `ng-click`.
- No usar el flujo redirect de FirebaseUI / `signInWithRedirect`: falla en navegadores que
  particionan el almacenamiento de terceros (app en `localhost`, auth en `firebaseapp.com`).
- El login con Google solo funciona desde dominios en Firebase Authentication → Authorized
  domains (`localhost` por defecto).
