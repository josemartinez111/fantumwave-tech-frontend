# 🗒️ Cloudflare Worker Notes — Template Starter

> The reusable Cloudflare Worker add-on for this Vue/Vite scaffold. Hono + module-based vertical slices,
> mirroring the .NET Minimal-API `Modules/` backend. Ships a `health-check-module` (default smoke test)
> and a `base-module` (light placeholder API to rename + fill in).
> **First thing after scaffolding: read the `TODO:` header at the top of `app/app.ts`.**

---

## 🧱 Folder Shape — Module-Based Vertical Slices

Each module is a `-module/` folder under `app/api-modules/` (≈ .NET `Modules/`). Feature modules carry the full vertical slice; `shared-module/` and the health module stay flatter.

```
cloudflare-worker/
├── app/
│   ├── app.ts                          # composition root (Program.cs analog) — the ONLY export default; CORS + app.route mounts + the rename TODO header
│   ├── server.ts                       # the "server": Hono app + logger + onError + (inert) scheduled cron stub
│   └── api-modules/                    # ≈ .NET Modules/
│       ├── base-module/                # a feature module (PLACEHOLDER — rename + fill in)
│       │   ├── presentation/           # baseEndpoint.ts   (createFactory handlers + route group)
│       │   ├── application/            # baseService.ts    (orchestration + I/O inlined — no separate provider)
│       │   └── domain/                 # baseModel.ts + baseConstants.ts
│       ├── health-check-module/        # ≈ HealthCheckModule — flattened, presentation only
│       │   └── presentation/           # healthCheckEndpoint.ts  (GET /api/health-check smoke route)
│       └── shared-module/              # ≈ SharedModule — flat, no slice layers
│           ├── worker-env.ts           # WorkerEnv + WorkerHonoEnv ({ Bindings: WorkerEnv })
│           └── httpStatus.ts           # STATUS const + HttpStatus union — reuse as-is
├── test/                               # vitest + @cloudflare/vitest-pool-workers; mirrors the module tree
│   └── health-check-module/            # healthCheck.test.ts — the default scaffold smoke test
├── documentations/
├── vitest.config.ts                    # cloudflareTest plugin → wrangler.toml + path-alias re-declares
├── wrangler.toml                      # main → app/app.ts
└── tsconfig.json                       # paths aliases, no baseUrl
```

| Layer | .NET analog | Holds |
|-------|-------------|-------|
| `app/app.ts` | `Program.cs` | the one `export default` worker object + CORS allowlist + `app.route` mounts. Quarantines Cloudflare's `export default {}` rule to one file. |
| `app/server.ts` | wiring section of `Program.cs` | Hono `app` + `logger` + `onError` + the `scheduled` cron handler (`export const`). |
| `app/api-modules/` | `Modules/` | every `-module/` folder. Imports flow **downward** (`app/` → `api-modules/`); a module never imports back up into `app/`. |
| `presentation/` | `Presentation/*Endpoints.cs` | `createFactory` handlers + route group (`new Hono()`). Group declared here, mounted in `app.ts`. |
| `application/` | `Application/Services/` | validate → call infra → normalize. Knows nothing about HTTP or KV. |
| `infrastructure/` | `Infrastructure/` | upstream fetches + KV cache. All I/O. **Optional** — for a simple API, inline the I/O in the service (base-module does this); add this layer only when the I/O grows. |
| `domain/` | `Domain/{Entities,DTOs}` | `*Model.ts` types (+`Model` postfix) + `*Constants.ts`. Depends on nothing. |
| `shared-module/` | `SharedModule` | `WorkerEnv`/`WorkerHonoEnv`, `STATUS`/`HttpStatus`. Flat, feature-agnostic. |

**No barrels.** Import the exact file via per-module aliases (`@base-module/application/baseService`).

**Path aliases** (`tsconfig.json` `paths` **and** `vitest.config.ts` `resolve.alias` — Vite ignores tsconfig `paths`): `@app/*`, `@base-module/*`, `@health-check-module/*`, `@shared-module/*`. One alias per module, 1:1 with the folder name.

**Adding / renaming a module:** make `app/api-modules/<name>-module/{presentation,application,domain}` (add `infrastructure/` only when the I/O grows — otherwise inline it in the service), add an `@<name>-module/*` alias to **both** `tsconfig.json` and `vitest.config.ts`, export the route group from the endpoint (`new Hono<WorkerHonoEnv>()`), and mount it in `app/app.ts` with `app.route('/api', <name>Routes)`.

---

## 🪢 Hono — The Framework Layer

`new Hono<WorkerHonoEnv>()` + `hono/logger` + `hono/cors` allowlist + `app.onError`.

- **Generics everywhere:** `new Hono<WorkerHonoEnv>()`, `createFactory<WorkerHonoEnv>()`. `WorkerHonoEnv = { Bindings: WorkerEnv }` lives in `shared-module/worker-env.ts` so `ctx.env` is fully typed.
- Context is **`ctx`**, not `c`.
- **Extract handlers, never inline** — `createFactory().createHandlers(async (ctx) => {...})`, then `routeGroup.post('/path', ...handlers)`.
- **Status codes:** Hono ships only **types** (`ContentfulStatusCode` from `hono/utils/http-status`), no value enum. So `shared-module/httpStatus.ts` keeps the `STATUS` const; its `HttpStatus` union is a subset of `ContentfulStatusCode`, so `ctx.json(body, result.statusCode)` type-checks with **no casts**.
- **Entry split:** `server.ts` builds `app` + `logger` + `onError` + `scheduled` (`export const`). `app.ts` adds CORS, mounts route groups, and is the only `export default` (`{ fetch: app.fetch, scheduled }`). `wrangler.toml` `main` → `app/app.ts`.

---

## 🧪 Testing — `vitest` + `@cloudflare/vitest-pool-workers`

Tests run **inside real `workerd`**, so `env` bindings (KV, vars from `wrangler.toml`) are real, not mocked.

- `vitest.config.ts`: the `cloudflareTest({ wrangler: { configPath: './wrangler.toml' } })` plugin + `resolve.alias` (the module aliases re-declared, since Vite ignores tsconfig `paths`).
- `tsconfig.json` `types` includes `@cloudflare/vitest-pool-workers/types` (the `/types` subpath — that's what exposes the `cloudflare:test` module: `SELF`, `env`, …).
- `SELF.fetch(...)` drives the whole worker end to end (through `app.ts`, CORS, routing).
- Run with `pm test:worker`. The `health-check-module` test (`GET /api/health-check` → 200, `?fail=true` → 503) is the always-there smoke test — keep it green.

> **API note (`@cloudflare/vitest-pool-workers` 0.16 / vitest 4):** the old `defineWorkersConfig` from `@cloudflare/vitest-pool-workers/config` is **gone**. Use the `cloudflareTest` plugin inside `defineConfig` from `vitest/config`.

> **Install note:** this worker is its own package. If the repo root has a `pnpm-workspace.yaml`, install the worker standalone: `pnpm install --ignore-workspace` from `cloudflare-worker/`. pnpm may report ignored build scripts (`workerd`, `esbuild`) — tests still run; approve with `pnpm approve-builds` if you hit a pool-startup error.

---

## 🔐 Secrets & Env — Three Channels (don't confuse them)

| Channel | File / Store | Public or Secret | Committed? |
|---------|--------------|------------------|------------|
| Public config vars | `wrangler.toml` → `"vars"` (URLs, `ALLOWED_ORIGINS`) | Public | ✅ yes |
| TS binding types | `shared-module/worker-env.ts` (`WorkerEnv`) | Types only | ✅ yes |
| Local secret | `.dev.vars` | Secret | ❌ gitignored |
| Production secret | Cloudflare secret store (`wrangler secret put`) | Secret | n/a |

- Secrets (e.g. `BASE_API_KEY`) live in `.dev.vars` locally (copy from `.dev.vars.example`) and the CF secret store in prod — **never** in `wrangler.toml`, code, or `VITE_` vars. The frontend keeps only the public Worker URL (`VITE_<X>_WORKER_URL`).
- `wrangler.toml` holds **zero secrets** — only public URLs, the KV id, the route, the cron. Keep it committed (it's the deploy manifest).

---

## 🧭 First-Time Setup — Run Order (per scaffolded project)

1. Read + action the `TODO:` header in `app/app.ts` (rename knobs).
2. `pnpm install --ignore-workspace` (in `cloudflare-worker/`).
3. `pm test:worker` → health-check green proves the wiring.
4. `npx wrangler login` (one-time).
5. `pm create:cache` → paste the id into `wrangler.toml` (or delete the KV block if unused).
6. `pm secret:worker` → set your production secret; copy `.dev.vars.example` → `.dev.vars` for local.
7. Build out `base-module` (rename + real logic), then `pm run:worker` / `pm deploy:worker`.

---

_Append new sections as decisions land. Keep the "why" — that's the part that's hard to recover later._
