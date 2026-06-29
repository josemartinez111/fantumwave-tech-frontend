// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
// CLOUDFLARE: APP > SERVER.TS
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import { Context, Hono } from 'hono';
import { logger } from 'hono/logger';
import type { WorkerEnv, WorkerHonoEnv } from '@shared-module/worker-env';
import { STATUS } from '@shared-module/httpStatus';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

// --- The server: base Hono app + cross-cutting middleware. Routes get mounted onto it in app.ts. ---
export const app = new Hono<WorkerHonoEnv>();
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

// --- Real request logging (method, path, status, timing). ---
app.use(logger());
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

// --- Global error net: known outcomes return their own shape; any uncaught throw degrades to a clean 500. ---
app.onError((error, ctx: Context<WorkerHonoEnv>) => {
	console.error(error instanceof Error ? error.message : String(error));

	const response = ctx.json(
		{
			success: false,
			statusCode: STATUS.INTERNAL_SERVER_ERROR,
			message: 'Unexpected server error.',
		},
		STATUS.INTERNAL_SERVER_ERROR,
	);

	return response;
});
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
// ---
// No-op cron stub. The wiring is here so you can register weekly/daily work without
// touching app.ts. TODO: do real work, e.g. `ctx.waitUntil(refreshSomething(env))`,
// and rename `_env`/`_ctx`. If you have no cron, delete this export AND the
// "triggers.crons" block in wrangler.toml.
// ---
export const scheduled = (
	_event: ScheduledController,
	_env: WorkerEnv,
	_ctx: ExecutionContext,
): void => {
	// TODO: ctx.waitUntil(yourCronWork(env));
};
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
