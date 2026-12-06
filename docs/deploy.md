# Despliegue en GitHub Pages

[`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) despliega en cada push a
`master` (o a mano con *Run workflow*):

1. `npm ci`
2. `npm run check:changelog`
3. `npm run build` → `dist/`
4. Publica `dist/` con `actions/deploy-pages`.

URL: `https://alexkander.github.io/lab-scrumcards/`

## Configuración necesaria (una vez)

- *Settings → Pages → Build and deployment → Source*: **GitHub Actions**.
- En un plan gratuito, Pages requiere que el repositorio sea público.

`vite.config.js` usa `base: './'`, así que el build funciona bajo `/lab-scrumcards/` sin
configurar el nombre del repo. Si se agrega un router, usar rutas hash (`#/...`) o un
`404.html`, porque Pages no reescribe rutas a `index.html`.

Solo se despliega la app de la raíz; `old/` no se publica.
