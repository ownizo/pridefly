import type { APIRoute } from 'astro';
import { getMeta, maskKeyId } from '../../../lib/atlas/client';
import { errorResponse, json, testGuard } from '../../../lib/atlas/test-guard';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
    const denied = testGuard(request);
    if (denied) return denied;
    try {
        const meta = await getMeta();
        return json({ ...meta, key: { ...meta.key, keyId: maskKeyId(meta.key?.keyId) } });
    } catch (e) {
        return errorResponse(e);
    }
};
