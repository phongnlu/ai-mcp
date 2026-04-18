# [AI - MCP]

[This project is to create a ready to be deployed to GCP for any MCP server on https://mcpservers.org]

**Web (production):** tbd
**Web (service URL):** tbd

---

## Tech stack

| Layer | Technology |
|---|---|
| Monorepo | Turborepo |
| Web | Next.js 15 (App Router) |
| State | Zustand + React Query |
| API | REST (Next.js App Router, gated by api key) |
| Auth | NextAuth v4 + Google OAuth |
| Database | MongoDB via Mongoose |
| File storage | AWS S3 |
| CI/CD | GitHub Actions |
| Web hosting | Google Cloud Run (us-west1) |

---

## Monorepo structure

```
apps/
  web/                  # Next.js app (web)
packages/
  api/                  # REST Next.js App Router + Axios client
  ui/                   # UI components
  config/               # ESLint, TypeScript, Tailwind configs
  types/                # Shared TypeScript types
```

All packages are importable as `@repo/<name>` via workspace aliases.

---

## Local development

### Prerequisites

- Node.js v22 (via nvm: `nvm use`)
- pnpm v9 (`npm i -g pnpm`)

### Setup

```bash
# 1. Copy and fill in environment variables
cp .env.example apps/web/.env.local
# edit apps/web/.env.local with your values

# 2. Generate HTTPS cert (one-time)
brew install mkcert && mkcert -install
cd apps/web && mkcert localhost && cd ../..

# 3. Install dependencies
pnpm install

# 4. Start web + mobile simultaneously
pnpm dev
```

### Run targets individually

```bash
nvm use                          # switch to Node 22 first
pnpm dev                     # https://localhost:3000
```

---

## Environment variables

### Web (`apps/web/.env.local`)
| `GOOGLE_CLIENT_ID` | Yes | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Yes | Google OAuth client secret |
| `NEXTAUTH_SECRET` | Yes | NextAuth signing secret |
| `NEXTAUTH_URL` | Yes | App base URL (e.g. `https://localhost:3000`) |

In production, web secrets are stored in GCP Secret Manager and injected at runtime by Cloud Run.

---

## Architecture

TBD

---

## Database

```bash
pnpm db:seed           # seed development data
```

Mongoose models live in `packages/api/src/models/`. Connection helper is at `packages/api/src/lib/db.ts`.

---

## Testing

```bash
pnpm test              # unit tests (Vitest) across all packages
pnpm test:e2e          # Playwright E2E tests (web)
```

- Unit tests colocated with source (`*.test.ts`)
- E2E web tests in `apps/web/e2e/`
- E2E mobile tests in `apps/mobile/e2e/`

---

## Web deploy (Google Cloud Run)

Deployments are **manual only** — triggered on demand. There is no auto-deploy on push.

- **GCP Project:** `tbd`
- **Region:** `us-west1`
- **Service URL:** tbd
- **Custom domain:** tbd

### Deploy with version bump (recommended)

```bash
pnpm deploy        # bumps patch version + builds + pushes + deploys
```

### Version bump only

```bash
pnpm version:patch     # 1.0.x → 1.0.x+1
pnpm version:minor     # 1.x.0 → 1.x+1.0
pnpm version:major     # x.0.0 → x+1.0.0
```

### Manual deploy (no version bump)

```bash
bash infra/deploy-web.sh
```

### Trigger via GitHub Actions

```bash
gh workflow run deploy-web.yml                        # build + deploy
gh workflow run deploy-web.yml -f skip_build=true     # redeploy :latest (rollback)
```

---

## CI/CD (GitHub Actions)

| Workflow | Trigger | What it does |
|---|---|---|
| `ci.yml` | PR, push to main | Lint, type-check, unit tests |
| `e2e.yml` | Push to main | Playwright E2E on web |
| `deploy.yml` | **Manual only** | Build Docker image → push GCR → deploy Cloud Run |

---

## Code conventions

- **TypeScript strict mode** everywhere — no `any`, no `ts-ignore` without a comment explaining why
- **No barrel files** (`index.ts` re-exports) — import directly from source files to keep tree-shaking effective
- **API calls** go through REST — no direct `fetch` calls to internal endpoints from the frontend
- **Secrets** are never hardcoded — use environment variables; 

---

## Project structure (detail)

tbd

---

## API reference

tbd

---

## Troubleshooting

tbd
