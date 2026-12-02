# HardEnough

**Adaptive assessment of statistical skills** — [hardenough.pro](https://hardenough.pro/). Methodologists build a statistics item bank (descriptive statistics, probability, distributions, inference, regression, data interpretation); teachers assign tests to cohorts; respondents take attempts that adapt to their estimated ability (Ship 1 algorithm: **Elo–Rasch 1PL**), so each person sees fewer, better-targeted items.

HardEnough is a fork of the open-source [a_daptive](https://github.com/dorohovea-code/a_daptive) platform (MIT). The adaptive engine, data model, and APIs are unchanged; internal identifiers (`a_daptive.items` exchange format, cookie names) keep the upstream names for compatibility.

[Deploy guide](docs/DEPLOYMENT.md) · [Architecture](docs/ARCHITECTURE.md) · [Agent context](AGENTS.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [License (MIT)](LICENSE)

## Features

- Roles: **Student**, **Teacher**, **Methodologist**, **Admin** (multi-role accounts + header switcher)
- Domain tree, item bank, adaptive tests, courses, group hierarchy & invites
- Compact item **player** vs simple Qualtrics-like app shell / role cabinets
- Item stems: Markdown + **LaTeX-like** math and optional graphs
- PostgreSQL, session auth, optional **Resend** system emails
- UI languages: English / Russian

## Quick start (local)

Requirements: **Node.js 20+**. Database: **PostgreSQL** (Docker recommended) or **SQLite** for a quick local tryout.

### Option A — PostgreSQL with Docker (recommended)

1. Install/start **Docker Desktop** and wait until the engine is running.
2. Then:

```bash
git clone https://github.com/kenner16/hardenough
cd hardenough
cp .env.example .env
npm install
npm run db:up          # starts Postgres on localhost:5432
npm run db:generate
npm run db:deploy
npm run db:seed
npm run dev
```

If you see `Can't reach database server at localhost:5432`, Docker is usually
stopped — open Docker Desktop, wait until it is healthy, then `npm run db:up`
again.

### Option B — SQLite (no Docker)

Good for a fast local smoke-test. **Not for production.**

```bash
cp .env.example .env
npm install
npm run db:use-sqlite  # sets DATABASE_URL=file:./prisma/dev.db
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

Switch back later with `npm run db:use-postgres` (then `db:up` → `db:generate` → `db:deploy`).

Open [http://localhost:3000](http://localhost:3000).

`npm run db:seed` loads a small statistics topic tree, one module and a short
adaptive test ("Statistics quick check", 12 starter items). It is idempotent,
never deletes data and creates **no user accounts**. Create your admin with:

```bash
ADMIN_EMAIL=you@example.com npm run admin:create -- --generate
```

The generated one-time password is printed once; change it after first login.
Alternatively set `ADMIN_PASSWORD` (12+ chars) in the environment instead of `--generate`.
Teachers, methodologists and students are then created from the admin and
invite flows in the app.

## Deploy on a real server

Follow **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** for Postgres, env vars, HTTPS, Resend, systemd/proxy, and updates.

Minimal production flow:

```bash
cp .env.example .env   # set DATABASE_URL, AUTH_SECRET, APP_URL, optional Resend
npm install
npm run db:deploy
npm run build
npm start              # behind HTTPS reverse proxy
```

## Project layout

| Path | Purpose |
|------|---------|
| `src/app` | Pages + API routes |
| `src/components` | Shell, cabinets, player UI |
| `src/lib` | Auth, adaptive engine, email, i18n |
| `prisma` | Schema, migrations, seed |
| `docs` | Operator & architecture docs |

## Core concepts

- **Domain** tree — items only on leaf domains; θ tracked per leaf
- **Course** — catalog wrapper linking many tests
- **Test** — item bank, instruction, attempt limits, `algorithmId`, optional public demo token
- **Assignment** — test *or* course → group (inherits down the group tree)
- **Attempt** / responses — adaptive updates; abandon counts; demos are sandboxed

## Documentation

| Doc | Description |
|-----|-------------|
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | How to publish on a real server |
| [docs/ITEM_EXCHANGE.md](docs/ITEM_EXCHANGE.md) | Item bank JSON import / export |
| [/authors/items](/authors/items) | Author guide: question types & settings |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | System design map |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Dev setup, PR workflow |
| [SECURITY.md](SECURITY.md) | Vulnerability reporting |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community standards |
| [LICENSE](LICENSE) | MIT |

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

## License

MIT — see [LICENSE](LICENSE).
