# Deploy on Fly.io (Amsterdam)

Target: **HardEnough** at `https://hardenough.pro`, Fly app in `ams`, Fly Managed
Postgres (MPG) in `ams`. Files: `Dockerfile`, `fly.toml`, `.dockerignore`.
General env reference: [DEPLOYMENT.md](DEPLOYMENT.md).

How it works: the image is a Next.js `standalone` build plus the Prisma CLI.
`release_command` in `fly.toml` runs `prisma migrate deploy` in a temporary
machine before each release; if it fails, the release is aborted.

## Secrets

| Secret | Required | Value |
|--------|----------|-------|
| `APP_URL` | yes | `https://hardenough.pro` (no trailing slash) |
| `AUTH_SECRET` | yes | `openssl rand -base64 48` (>= 32 chars) |
| `DATABASE_URL` | yes | Set by `fly mpg attach` (pooled PgBouncer URL) |
| `MIGRATE_DATABASE_URL` | recommended | MPG **direct** URL, used only by `release_command` |
| `RESEND_API_KEY`, `EMAIL_FROM` | optional | Needs a verified Resend domain |

Non-secret env (`DEFAULT_LOCALE`, build arg `NEXT_PUBLIC_DEFAULT_LOCALE`) live in
`fly.toml`; change both together (the public one is baked in at build time).

## Setup checklist (run once, in order)

Needs `flyctl` and `fly auth login`. App name `hardenough` must be free; if not,
edit `app` in `fly.toml` and use that name below.

```bash
# 1. Create the app (no deploy yet; keep the committed fly.toml)
fly apps create hardenough

# 2. Create Managed Postgres in Amsterdam (pick a plan; pg 16/17/18)
fly mpg create --name hardenough-db --region ams --plan basic
fly mpg list                                  # note the CLUSTER_ID

# 3. Attach: sets the DATABASE_URL secret (pooled URL) on the app
fly mpg attach <CLUSTER_ID> -a hardenough

# 4. Direct (non-pooled) URL for migrations: copy it from the cluster's
#    Connection tab (host direct.<id>.flympg.net) in the dashboard
fly secrets set -a hardenough --stage MIGRATE_DATABASE_URL='postgres://…direct…'

# 5. App secrets (--stage: apply on the first deploy)
fly secrets set -a hardenough --stage \
  APP_URL='https://hardenough.pro' \
  AUTH_SECRET="$(openssl rand -base64 48)"
# optional email:
# fly secrets set -a hardenough --stage RESEND_API_KEY='re_…' EMAIL_FROM='HardEnough <noreply@hardenough.pro>'

# 6. First deploy (builds image, runs migrations, starts 1 machine in ams)
fly deploy -a hardenough --ha=false

# 7. Custom domain + TLS
fly certs add hardenough.pro -a hardenough
fly certs add www.hardenough.pro -a hardenough    # optional
fly ips list -a hardenough                        # A/AAAA targets
fly certs show hardenough.pro -a hardenough       # shows exact DNS records

# 8. DNS at the registrar: apex A + AAAA to the app IPs (or whatever
#    `fly certs show` lists), optional www CNAME -> hardenough.fly.dev.
#    Wait until `fly certs check hardenough.pro` is Ready.

# 9. Smoke test
curl -I https://hardenough.pro
fly logs -a hardenough
```

Notes:

- MPG is on Fly's private network. `DATABASE_URL` from `attach` works from the
  app and release machines. For the pooled URL add `?pgbouncer=true` (Prisma
  needs it behind PgBouncer transaction pooling); migrations should use the
  direct URL via `MIGRATE_DATABASE_URL`. Verify the URL formats in the MPG dashboard.
- Developer MPG plan has no PgBouncer; `attach` then uses the direct URL and
  `MIGRATE_DATABASE_URL` is unnecessary.
- Scale later: `fly scale count 2 -a hardenough` (keep `ams`), `fly scale memory 2048`.
- Back up and review MPG plan/storage before real student data.
- Ongoing release: `fly deploy -a hardenough` (migrations run automatically).
- The build uses `next build --webpack` because Turbopack failed on
  `next/font/google` in some build environments; switch back when verified.

## Starter content and first admin

The image ships `scripts/` and `prisma/seed-data/`. Both scripts are plain Node
(no tsx needed) and safe on production: `seed-stats.mjs` never deletes data and
creates no users; `create-admin.mjs` only adds a user/role.

```bash
fly ssh console -a hardenough -C "node scripts/seed-stats.mjs"
fly ssh console -a hardenough -C "sh -c 'ADMIN_EMAIL=you@example.com node scripts/create-admin.mjs --generate'"
```

The second command prints a one-time password once; store it and change it after
first login. Do not run the old demo seed or paste demo data via `fly mpg connect`.

## Troubleshooting

| Symptom | Check |
|---------|-------|
| Release fails at migrate | `fly logs`; `MIGRATE_DATABASE_URL` direct URL; MPG cluster running |
| Machine crash-loops on boot | `AUTH_SECRET` (>= 32 chars), `APP_URL`, `DATABASE_URL` set (`fly secrets list`) |
| Login cookie missing | `APP_URL` must equal the browser origin (HTTPS, same host) |
| Health check failing | `fly checks list`; check hits `GET /` on port 3000 |
