# App React (raíz)

Esqueleto mínimo de la nueva versión de Scrum Cards (desde `v0.4.0`). Todavía no
tiene funcionalidad: muestra el nombre y la versión.

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) 19.
- Dependencias: solo `react` y `react-dom`; de desarrollo, `vite` y `@vitejs/plugin-react`.
  Agregar una dependencia nueva es una decisión explícita: justificarla en el commit y en el CHANGELOG.
- Node `>=20.19` (requisito de Vite).

## Estructura

```
index.html          punto de entrada de Vite
vite.config.js      base relativa (GitHub Pages) e inyección de __APP_VERSION__
public/             archivos estáticos copiados tal cual (favicon)
src/main.jsx        monta <App /> en #root
src/App.jsx         componente raíz
src/index.css       estilos globales
scripts/            scripts de mantenimiento sin dependencias (p. ej. check-changelog.js)
```

`__APP_VERSION__` es la `version` de `package.json`, inyectada en build por `vite.config.js`.

## Comandos

```sh
npm install
npm run dev              # servidor de desarrollo en http://localhost:5173
npm run build            # build de producción en dist/
npm run preview          # sirve dist/ localmente
npm run check:changelog  # verifica que CHANGELOG.md tenga la versión actual
```

No hay tests ni linter configurados todavía.
