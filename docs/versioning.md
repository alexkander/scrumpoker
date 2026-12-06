# Versionado y CHANGELOG

## Versiones

- El proyecto usa [Versionado Semántico](https://semver.org/lang/es/) (`MAYOR.MENOR.PARCHE`).
- La fuente de verdad es `version` en `package.json` (la app la muestra en pantalla).
- Mientras la versión sea `0.x`, un cambio incompatible sube MENOR y uno compatible sube PARCHE.
  `1.0.0` se publicará cuando la app sea usable de punta a punta.
- `old/` (AngularJS) no tiene versión propia: queda congelada y sus cambios se registran en el
  CHANGELOG raíz. Su `old/package.json` conserva el nombre y la versión originales.

## CHANGELOG

- [`CHANGELOG.md`](../CHANGELOG.md) sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).
- Todo cambio visible para usuarios, de dependencias o de despliegue se anota en
  `## [Unreleased]`, en el mismo commit, bajo `Added`, `Changed`, `Deprecated`, `Removed`,
  `Fixed` o `Security`. Los cambios incompatibles se marcan con **BREAKING:**.
- `npm run check:changelog` (y el workflow de despliegue) falla si la versión de `package.json`
  no tiene su sección en el CHANGELOG.

## Publicar una versión

1. Elegir la versión nueva según los cambios de `[Unreleased]`.
2. Renombrar `## [Unreleased]` a `## [X.Y.Z] - AAAA-MM-DD` y dejar un `## [Unreleased]` vacío encima.
3. Actualizar los enlaces de comparación al final del CHANGELOG.
4. `npm version X.Y.Z --no-git-tag-version` (actualiza `package.json` y `package-lock.json`).
5. Commit `Version X.Y.Z` y tag anotado: `git tag -a vX.Y.Z -m "vX.Y.Z"`.
6. `git push --follow-tags`.

## Versiones retroactivas

Las versiones anteriores a `0.4.0` se asignaron después, sobre commits existentes:

| Tag | Commit | Fecha | Hito |
|---|---|---|---|
| `v0.1.0` | `f4c3a12` | 2018-09-11 | AngularJS completa |
| `v0.2.0` | `55d6e6d` | 2019-07-17 | Último commit de la reescritura React (CRA) |
| `v0.2.1` | `dfeb959` | 2022-04-11 | Actualizaciones de seguridad de Dependabot |
| `v0.3.0` | `da02f8c` | 2026-12-06 | Nuevo proyecto Firebase, arreglos de `old/`, bower → npm |
