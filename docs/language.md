# Language

## Repository: English

Everything committed to the repository is written in English: code, identifiers, UI text,
documentation (`README.md`, `CLAUDE.md`, `docs/`), `CHANGELOG.md`, commit messages, tag messages,
pull requests and issues.

Exceptions, because changing them would break running data or rewrite history:

- `old/` source code: its identifiers and UI text are in Spanish and its Firestore collection and
  field names (`usuarios`, `equipos`, `votos`, `_roles`, `votacion`, `integrante`…) are the stored
  data model. `old/` is frozen; do not translate it.
- Git history: commits and tags created before this rule (up to `v0.4.0`) keep their Spanish
  messages.

## Agent ↔ human communication: English or Spanish

Agents may talk with humans in English or Spanish, following the language the human uses. This
only applies to the conversation; anything the agent writes into the repository follows the
English rule above.
