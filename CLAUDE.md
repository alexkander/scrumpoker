# CLAUDE.md

Guía para Claude Code (claude.ai/code) en este repositorio. Es un resumen: el detalle está en
[`docs/`](docs/README.md).

## Qué es

Scrum Cards: app de planning poker para equipos. La UI, los identificadores (`equipo`,
`votacion`, `integrante`), la documentación y los mensajes de commit están en español.

| | Ubicación | Estado | Docs |
|---|---|---|---|
| App React | raíz | Esqueleto mínimo (Vite + React 19), desplegada en GitHub Pages | [docs/app.md](docs/app.md), [docs/deploy.md](docs/deploy.md) |
| Versión AngularJS | `old/` | Completa (Firebase), congelada | [docs/legacy-angularjs.md](docs/legacy-angularjs.md) |

## Comandos (raíz)

`npm install`, `npm run dev`, `npm run build`, `npm run check:changelog`. No hay tests ni linter.

## Reglas

- **Documentación modular** ([docs/documentation.md](docs/documentation.md)): `CLAUDE.md` y
  `README.md` son cortos y enlazan a `docs/`. Cada tema va en su propio `docs/<tema>.md`, listado
  en [docs/README.md](docs/README.md). No duplicar contenido entre archivos; actualizar la doc en
  el mismo commit que el código.
- **Versionado semántico y CHANGELOG** ([docs/versioning.md](docs/versioning.md)): todo cambio
  relevante se anota en `## [Unreleased]` de `CHANGELOG.md` en el mismo commit. La versión vive en
  `package.json`; cada versión publicada lleva un tag anotado `vX.Y.Z`.
- **Mobile first** ([docs/ui.md](docs/ui.md)): estilos base para móvil y `min-width` para
  pantallas mayores; en web, cuidar las proporciones (ancho de contenido acotado, cartas con
  `aspect-ratio`, más columnas en vez de elementos más grandes).
- **Dependencias mínimas**: no agregar dependencias sin una razón explícita.
- **Sin secretos en el repo** (es público): ver [docs/security.md](docs/security.md). La config
  web de Firebase no es secreta.
- `old/` está congelada: solo arreglos para que siga funcionando.
