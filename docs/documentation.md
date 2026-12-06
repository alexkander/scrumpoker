# Reglas de documentación

- La documentación es **modular**: cada tema en su propio archivo en `docs/`, listado en
  [`docs/README.md`](README.md).
- `README.md` (para personas) y `CLAUDE.md` (para agentes) en la raíz son cortos: contienen
  solo lo imprescindible y enlazan a `docs/`. No duplicar contenido; si un tema crece, se mueve a
  un archivo de `docs/` y se reemplaza por un enlace.
- Un tema nuevo implica crear `docs/<tema>.md`, agregarlo al índice y enlazarlo desde
  `README.md` y/o `CLAUDE.md` si corresponde.
- Mantener la documentación al día en el mismo commit que el cambio de código que la afecta.
- Idioma: español (como la UI y los commits).
