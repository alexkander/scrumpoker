# Changelog

Todos los cambios relevantes de este proyecto se documentan en este archivo.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y el proyecto usa [Versionado Semántico](https://semver.org/lang/es/).
Reglas del proyecto: [docs/versioning.md](docs/versioning.md).

## [Unreleased]

### Added
- Guía de diseño mobile first con proporciones para la versión web ([docs/ui.md](docs/ui.md)).

## [0.4.0] - 2026-12-06

### Added
- Nuevo esqueleto de la app React en la raíz: Vite + React 19, sin más dependencias.
- Despliegue automático en GitHub Pages con GitHub Actions.
- Versionado semántico y este CHANGELOG, con tags retroactivos `v0.1.0`–`v0.3.0`.
- Documentación modular en `docs/`, referenciada desde `README.md` y `CLAUDE.md`.
- Verificación de que `CHANGELOG.md` tiene una entrada para la versión de `package.json` (`npm run check:changelog`).

### Removed
- **BREAKING:** La app React anterior (Create React App 2, Redux, antd 3, Firebase 5): login,
  listado y edición de equipos e integrantes. Sigue en el historial de git (tag `v0.3.0`).

## [0.3.0] - 2026-12-06

### Changed
- Configuración de Firebase apuntando al nuevo proyecto `scrum-cards-ebd50` (el anterior ya no existe).
- Versión AngularJS (`old/`): las librerías del navegador pasan de bower a npm.

### Fixed
- Versión AngularJS: el login con Google (se usa `signInWithPopup` en lugar del flujo redirect de
  FirebaseUI) y los `ng-click`, que un parche global bloqueaba.
- Versión AngularJS: la instalación de dependencias con Node 10.

## [0.2.1] - 2022-04-11

### Security
- Actualización de dependencias con vulnerabilidades (Dependabot): axios, node-sass, ws,
  follow-redirects, url-parse, moment y lodash.

## [0.2.0] - 2019-07-17

### Added
- Reescritura en React (Create React App, Redux, antd): login con Google, listado, creación,
  edición y borrado de equipos, y vista de integrantes. Incompleta: sin votaciones.

### Changed
- La versión AngularJS se mueve a `old/`.

## [0.1.0] - 2018-09-11

### Added
- Primera versión, en AngularJS + Firebase (Firestore), empaquetable con Cordova: login con Google,
  equipos, integrantes, rondas de votación de planning poker y resultados (promedio, ∞, "no sé",
  quién no votó).

[Unreleased]: https://github.com/alexkander/lab-scrumcards/compare/v0.4.0...HEAD
[0.4.0]: https://github.com/alexkander/lab-scrumcards/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/alexkander/lab-scrumcards/compare/v0.2.1...v0.3.0
[0.2.1]: https://github.com/alexkander/lab-scrumcards/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/alexkander/lab-scrumcards/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/alexkander/lab-scrumcards/releases/tag/v0.1.0
