# Seguridad y secretos

## Reglas

- Nunca commitear secretos: claves privadas, service accounts, tokens, contraseñas, `.env`.
  `.gitignore` ignora `.env` y `.env.*` (salvo `.env.example`).
- Si se commitea un secreto por error, **rotarlo primero**; reescribir el historial no basta
  porque el repositorio es público.
- Antes de publicar cambios grandes, escanear el historial:
  ```sh
  docker run --rm -v "$PWD":/repo:ro zricethezav/gitleaks:latest git /repo --redact
  ```

## Configuración de Firebase

`old/src/modules/app/app.js` contiene la configuración web de Firebase (`apiKey`, `projectId`…).
**No es un secreto**: Firebase la entrega a todo navegador que cargue la app. gitleaks la reporta
como `gcp-api-key`, pero es un falso positivo esperado. La protección real está en:

- Las **reglas de seguridad de Firestore** (en la consola de Firebase, no en este repo): deben
  exigir autenticación y limitar cada documento a sus miembros.
- **Authentication → Authorized domains**: solo dominios propios.
- Opcional: restringir la API key por referrer HTTP en Google Cloud Console → Credenciales.

## Auditoría del historial (2026-12-06, antes de hacer público el repo)

Escaneo con gitleaks de los 44 commits, más una búsqueda manual de nombres de archivo
(`.env`, `*.pem`, keystores, `google-services.json`, service accounts) y de correos, IPs y tokens.

| Hallazgo | Evaluación |
|---|---|
| API key web de Firebase del proyecto `scrum-cards-54322` (2018) | Proyecto eliminado. Pública por diseño. Sin acción. |
| API key web de Firebase del proyecto `scrum-cards-ebd50` (actual) | Pública por diseño. Revisar reglas de Firestore y restricciones de la key. |
| Correo del autor en los metadatos de los commits | Normal en git; ya visible en GitHub. |

No se encontraron claves privadas, credenciales de servidor ni archivos `.env`. No hace falta
reescribir el historial.
