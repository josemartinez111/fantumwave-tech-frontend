// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
// CLOUDFLARE: APP > API-MODULES > SHARED-MODULE > WORKER_ENV.TS
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

// ---
// Worker bindings. Secrets never live in code; set via `wrangler secret put`.
// TODO: rename BASE_CACHE / BASE_API_* to your domain and add the bindings your
// modules actually need. Keep the names in sync with wrangler.toml + .dev.vars.
// ---
export type WorkerEnv = {
	BASE_CACHE: KVNamespace;
	ALLOWED_ORIGINS: Array<string>;
	BASE_API_URL: string;
	BASE_API_KEY: string;
};

// --- Hono env generic: every `new Hono<WorkerHonoEnv>()` types `ctx.env` as the bindings above. ---
export type WorkerHonoEnv = {
	Bindings: WorkerEnv;
};
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
