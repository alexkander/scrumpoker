# Documentation rules

- Documentation is **modular**: each topic in its own file in `docs/`, listed in
  [`docs/README.md`](README.md).
- The root `README.md` (for people) and `CLAUDE.md` (for agents) are short: they contain only the
  essentials and link to `docs/`. Do not duplicate content; when a topic grows, move it to a file
  in `docs/` and replace it with a link.
- A new topic means creating `docs/<topic>.md`, adding it to the index and linking it from
  `README.md` and/or `CLAUDE.md` when relevant.
- Keep documentation up to date in the same commit as the code change that affects it.
- Language: English (see [language.md](language.md)).
