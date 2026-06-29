// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
// CLOUDFLARE: APP > API-MODULES > BASE-MODULE > APPLICATION
// > BASE_SERVICE.TS
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import type { WorkerEnv } from '@shared-module/worker-env';
import { STATUS } from '@shared-module/httpStatus';
import type {
	BaseActionResult,
	BaseItem,
} from '@base-module/domain/baseModel';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

// ---
// The brain + I/O inlined (no separate provider). TODO: replace the placeholder with a
// real `ky.get(...)` / KV read-through, and add validation + business logic.
//   - Upstream API:    const res = await ky.get(env.BASE_API_URL, { headers: { 'x-api-key': env.BASE_API_KEY }, throwHttpErrors: false });
//   - KV read-through: const cached = await env.BASE_CACHE.get<Array<BaseItem>>(BASE_CACHE_KEY, 'json');
// Rename `_env` → `env` once a binding is read.
// ---
export const fetchBaseResult = async (
	_env: WorkerEnv,
): Promise<BaseActionResult> => {
	try {
		// --- Placeholder items (inlined). TODO: fetch real data here. ---
		const items: Array<BaseItem> = [{ id: '1', name: 'Placeholder item' }];

		// --- Empty → 404 (still echo what we have); else 200. ---
		const result: BaseActionResult =
			items.length === 0
				? {
						success: false,
						statusCode: STATUS.NOT_FOUND,
						message: 'No items found.',
						items,
					}
				: {
						success: true,
						statusCode: STATUS.OK,
						message: 'Items loaded.',
						items,
					};

		return result;
	} catch (error: unknown) {
		// --- Any upstream throw lands here as a 500 with the raw cause attached. ---
		const cause = error instanceof Error ? error.message : String(error);
		console.error(cause);

		const result: BaseActionResult = {
			success: false,
			statusCode: STATUS.INTERNAL_SERVER_ERROR,
			message: 'Base lookup failed.',
			error: cause,
		};

		return result;
	}
};
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
