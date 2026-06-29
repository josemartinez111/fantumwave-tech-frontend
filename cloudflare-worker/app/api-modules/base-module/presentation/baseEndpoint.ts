// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
// CLOUDFLARE: APP > API-MODULES > BASE-MODULE > PRESENTATION
// > BASE_ENDPOINT.TS
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import { Hono } from 'hono';
import { createFactory } from 'hono/factory';
import type { WorkerHonoEnv } from '@shared-module/worker-env';
import { fetchBaseResult } from '@base-module/application/baseService';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

// --- Typed handler factory bound to the Worker env (extracted handler, never inlined at the route). ---
const workerFactory = createFactory<WorkerHonoEnv>();

// ---
// GET /api/base → placeholder BaseActionResult JSON.
// TODO: rename the route + handler to your domain. If you need a request body,
// switch to a POST handler and parse via `await ctx.req.json<YourParams>()`
// (see the privacy rule: POST with JSON body, no sensitive GET params).
// ---
const baseHandlers = workerFactory.createHandlers(async (ctx) => {
	const result = await fetchBaseResult(ctx.env);

	return ctx.json(result, result.statusCode);
});
// -- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ --

// --- Route group (declared here like a .NET endpoint class; mounted under /api in app.ts). ---
const baseRoutes = new Hono<WorkerHonoEnv>();
baseRoutes.get('/base', ...baseHandlers);
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
export { baseRoutes };
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
