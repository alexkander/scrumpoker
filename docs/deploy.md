# Deployment

The build is a static `dist/` folder with relative paths (`base: './'`). The same build is
published to two places. Only the root app is deployed; `old/` is not published.

| Target | URL | Workflow |
| --- | --- | --- |
| GitHub Pages | <https://alexkander.github.io/scrumpoker/> | [`.github/workflows/pages.yml`](../.github/workflows/pages.yml) |
| Home lab S3 (Garage) | <https://alexkander.dev/scrumpoker/> | [`.github/workflows/deploy-homelab.yml`](../.github/workflows/deploy-homelab.yml) |

The setup mirrors the one of `alexkander/eclipse-weather`.

## GitHub Pages

- Runs on every push to `master` and on manual dispatch: `npm ci`, `npm run check:changelog`,
  `npm run build`, `actions/upload-pages-artifact`, `actions/deploy-pages`.
- One-time setup: in *Settings → Pages*, set *Source* to **GitHub Actions**.

## Home lab S3 (Garage)

- **Bucket:** `scrumpoker.alexkander.dev`, with Garage website mode on (`index.html` per
  directory, `404.html` as the error document). This is only the bucket name, not the public URL.
- **Public URL:** the infrahomelab ingress routes `https://alexkander.dev/scrumpoker/*` to the
  bucket, stripping the `/scrumpoker` prefix, and redirects `/scrumpoker` to `/scrumpoker/`. The
  trailing slash matters: every app path is relative.
- **Endpoint:** `https://s3.home.alexkander.dev`, path-style, region `garage`. It is reachable
  **only from the LAN or the tailnet**, so the GitHub-hosted runner first joins the tailnet with
  `tailscale/github-action` (pinned by SHA, OIDC, `tags: tag:ci`).
- **Trigger:** push to `master`, ignoring `docs/**` and `*.md`, plus manual dispatch. Concurrency
  group `deploy-homelab`; a running deployment is never cancelled.

**Configuration (repository settings):**

| Kind | Name | Use |
| --- | --- | --- |
| Secret | `GARAGE_ACCESS_KEY_ID` | Mapped to `AWS_ACCESS_KEY_ID`. If it is empty, the job emits a notice and skips every step. |
| Secret | `GARAGE_SECRET_ACCESS_KEY` | Mapped to `AWS_SECRET_ACCESS_KEY`. |
| Variable | `TS_OAUTH_CLIENT_ID` | Tailscale OAuth client for the OIDC exchange. |
| Variable | `TS_AUDIENCE` | Audience of the Tailscale trust credential. |

**Master-only constraint.** The Tailscale trust credential is bound to this repository and
`refs/heads/master`. A workflow dispatched from any other branch or tag fails the token exchange
and never reaches the S3.

### `scripts/deploy-s3.sh`

1. Requires `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`. `S3_ENDPOINT`, `S3_BUCKET` and
   `AWS_DEFAULT_REGION` default to the values above.
2. **Outside CI** (no `CI` variable), it refuses to deploy unless the working tree is clean and
   `HEAD` equals `origin/master`.
3. Runs `npm run build`, then publishes in three steps:
   1. `dist/assets` → `assets/`, with `Cache-Control: public, max-age=31536000, immutable`
      (asset names carry content hashes).
   2. `dist` → bucket root, excluding `assets/*`.
   3. Stale objects are removed last, so no published page points to a deleted asset: the bucket
      is listed, compared with `dist/`, and missing keys are deleted with `s3api delete-objects` in
      batches of at most 1000. It is not `s3 sync --delete`, because Garage rejects the single
      `DeleteObject` requests aws-cli v2 sends (Garage issue #805).
4. Prints the short SHA that was deployed.

The AWS CLI is preinstalled on `ubuntu-latest`; a local run needs it installed.

## Not-found pages and routing

Neither target has a single-page-app fallback: an unknown path returns `404.html`. `public/404.html`
is a plain page with an absolute link to `/scrumpoker/`, because it can be served at any depth;
both targets serve the app under that path. If a router is added, use hash routes (`#/...`).

## Rollback

Deploy an earlier state of `master` again: revert on `master` and push, or from a machine on the
LAN or tailnet check out the commit and run
`CI=1 AWS_ACCESS_KEY_ID=… AWS_SECRET_ACCESS_KEY=… ./scripts/deploy-s3.sh` (`CI=1` skips the
clean-tree and `origin/master` checks).
