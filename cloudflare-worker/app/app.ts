// FILE: APP.TS
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
//               MAIN_ENTRY >> APP.TS
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
//                          IMPORTS
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import { cors } from 'hono/cors';
import type { WorkerEnv } from '@shared-module/worker-env';
import { app, scheduled } from '@app/server';
import { healthCheckRoutes } from '@health-check-module/presentation/healthCheckEndpoint';
import { baseRoutes } from '@base-module/presentation/baseEndpoint';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
//                        MIDDLEWARE
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

// ---
// TODO: Rename after scaffolding (the knobs that make this template yours)
//   - package.json      → "name"
//   - wrangler.toml    → "name", "routes", KV "binding" + "id", "vars", "triggers.crons"
//   - worker directory  → rename the "cloudflare-worker" folder itself
//   - base-module       → your domain name; update its @<name>-module/* alias in
//                         BOTH tsconfig.json "paths" AND vitest.config.ts resolve.alias
//   - frontend          → VITE_<X>_WORKER_URL (the only worker ref the frontend keeps)
//   - ALLOWED_ORIGINS   → swap localhost:5173 / your production domain (wrangler.toml "vars")
// ---

// ---
// TODO: What ships in this template (defaults — adapt or delete)
//   - health-check-module → GET /api/health-check (200; ?fail=true → 503). The default
//                           smoke test. `pm test:worker` must stay green.
//   - base-module         → GET /api/base, a light placeholder slice (4 layers). Rename
//                           + fill in. Need a request body? Swap the GET for a POST handler.
//   - shared-module       → worker-env.ts + httpStatus.ts. Generic, reuse as-is.
//   - KV (BASE_CACHE) + `scheduled` cron are present but inert — wire them or delete
//     (binding in wrangler.toml, the scheduled export in server.ts).
// ---

// ---
// Worker deps (matches package.json — the install list)
//   - hono                             // framework (router, cors, logger, onError)
//   - ky                               // HTTP client for upstream calls (drop if unused)
//   - @cloudflare/workers-types        // dev: runtime binding types
//   - @cloudflare/vitest-pool-workers  // dev: runs tests inside real workerd
//   - vitest                           // dev: test runner
//   - wrangler                         // dev: dev / deploy / secrets
//   - typescript                       // dev: tsc --noEmit (build:worker)
//   - prettier                         // dev: format:worker
// ---

// Composition root (Program.cs analog): apply CORS + mount the route groups
// under /api. CORS allowlist is `env` config; the Origin is echoed only when
// it matches (like a RequireCors policy).
// ---
app.use('/api/*', (ctx, next: () => Promise<void>) => {
	const allowlistCors = cors({
		origin: (origin: string) =>
			ctx.env.ALLOWED_ORIGINS.includes(origin) ? origin : '',
		allowMethods: ['GET', 'POST', 'OPTIONS'],
		allowHeaders: ['content-type'],
	});

	return allowlistCors(ctx, next);
});
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
//                    HTTP_HANDLERS/ROUTES
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

app.route('/api', healthCheckRoutes);
app.route('/api', baseRoutes);
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
//                     EXPORTED_HANDLER
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

// ---
// Cloudflare's dated rule still demands `export default {}`,
// so compose fetch + cron here and ship it.
// ---
const worker: ExportedHandler<WorkerEnv> = {
	fetch: app.fetch,
	scheduled,
};

// noinspection JSUnusedGlobalSymbols
export default worker;
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
