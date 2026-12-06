# Firestore data model

Used by the AngularJS version (`old/`) and by the previous React app (up to `v0.3.0`).
Firebase project: `scrum-cards-ebd50`. Security rules: [`old/firestore.rules`](../old/firestore.rules)
(analysis in [security.md](security.md#firestore-rules)). Collection and field names are in
Spanish because they are the stored data.

- `usuarios/{uid}` (users) — `{uid, email, photoURL, displayName}`, upserted (`merge: true`) on
  every login.
- `equipos/{id}` (teams) — `{nombre, _roles: {[uid]: 'owner' | 'integrante'}, votacion: <votos doc id> | false}`.
  Team membership is the `_roles` map (`integrante` = member); team lists are queried with
  `where('_roles.<uid>', '>', '')`.
- `votos/{id}` (votes) — one document per voting round:
  `{equipoId, votos: {[uid]: value | false}, cerrada, avg, sum, count, countVotos, countInfinite, countNose, countNoVoto}`.
  `false` = has not voted; `-1` = ∞; `-2` = "don't know" (`no sé`). The owner closes the round
  (`cerrada`), which writes the computed stats into the same document.
