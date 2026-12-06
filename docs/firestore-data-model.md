# Modelo de datos en Firestore

Usado por la versión AngularJS (`old/`) y por la app React anterior (hasta `v0.3.0`).
Proyecto Firebase: `scrum-cards-ebd50`.

- `usuarios/{uid}` — `{uid, email, photoURL, displayName}`, upsert (`merge: true`) en cada login.
- `equipos/{id}` — `{nombre, _roles: {[uid]: 'owner' | 'integrante'}, votacion: <id de votos> | false}`.
  La pertenencia al equipo es el mapa `_roles`; las listas se consultan con
  `where('_roles.<uid>', '>', '')`.
- `votos/{id}` — un documento por ronda de votación:
  `{equipoId, votos: {[uid]: valor | false}, cerrada, avg, sum, count, countVotos, countInfinite, countNose, countNoVoto}`.
  `false` = no ha votado; `-1` = ∞; `-2` = "no sé". El owner cierra la ronda, lo que escribe las
  estadísticas calculadas en el mismo documento.
