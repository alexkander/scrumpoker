# Security and secrets

## Rules

- Never commit secrets: private keys, service accounts, tokens, passwords, `.env` files.
  `.gitignore` ignores `.env` and `.env.*` (except `.env.example`).
- If a secret is committed by mistake, **rotate it first**; rewriting history is not enough
  because the repository is public.
- Before publishing large changes, scan the history:
  ```sh
  docker run --rm -v "$PWD":/repo:ro zricethezav/gitleaks:latest git /repo --redact
  ```

## Dependency updates

[`.github/dependabot.yml`](../.github/dependabot.yml) checks the root app's npm dependencies weekly
and excludes `old/`, which is frozen. Dependabot alerts for `old/` still show in the Security tab;
they are not acted on unless they keep `old/` from running.

## Firebase configuration

`old/src/modules/app/app.js` contains the Firebase web configuration (`apiKey`, `projectId`…).
**It is not a secret**: Firebase hands it to every browser that loads the app. gitleaks reports it
as `gcp-api-key`, an expected false positive. The real protection is:

- The **Firestore security rules**: copy in [`old/firestore.rules`](../old/firestore.rules)
  (see below).
- **Authentication → Authorized domains**: only our own domains.
- Optional: restrict the API key by HTTP referrer in Google Cloud Console → Credentials.

## Firestore rules

[`old/firestore.rules`](../old/firestore.rules) is a copy of the rules published in the Firebase
console (project `scrum-cards-ebd50`). The console is what is enforced: when they change there,
update this file in the same change, and vice versa.

Since 2026-12-06:

- `usuarios`: any signed-in user can read a single profile and search by uid prefix with at most
  5 results per query (the member search in `old/`); each user writes only their own profile.
- `equipos`: only members (`_roles`) can read a team. Only the owner can update or delete it. On
  creation, the creator must be the only member, as owner. The read condition mirrors the team
  list query (`where('_roles.<uid>', '>', '')`), which Firestore needs to accept the query.
- `votos`: only members of the round's team can read it; the team owner creates, closes and
  deletes it; a member can only change their own entry in `votos`, and only while the round is not
  `cerrada`.

Known limitation: any signed-in user can still read profile emails, five per query, by paging.
Hiding them would mean moving emails out of `usuarios`, which changes `old/`.

Before 2026-12-06 any signed-in user could read, modify or delete any team or voting round.

## History audit (2026-12-06, before making the repository public)

gitleaks scan of `master` and review of a `--mirror` clone of the remote (65 commits, including
Dependabot branches and pull requests, which only touch `package.json`/`package-lock.json`), plus
a manual search for file names (`.env`, `*.pem`, keystores, `google-services.json`, service
accounts) and for emails, IPs and tokens.

| Finding | Assessment |
|---|---|
| Firebase web API key of project `scrum-cards-54322` (2018) | Project deleted. Public by design. No action. |
| Firebase web API key of project `scrum-cards-ebd50` (current) | Public by design. Protected by the [Firestore rules](#firestore-rules). |
| Author email in commit metadata | Normal in git; already visible on GitHub. |

No private keys, server credentials or `.env` files were found. The history does not need to be
rewritten.
