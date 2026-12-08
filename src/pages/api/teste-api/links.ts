import type { APIRoute } from 'astro';
import { AtlasError, createLink } from '../../../lib/atlas/client';
import { errorResponse, json, readJson, testGuard } from '../../../lib/atlas/test-guard';
import { language, sanitizeTrip } from './_trip';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
    const denied = testGuard(request);
    if (denied) return denied;
    try {
        const body = await readJson(request);
        if (typeof body.sessionId !== 'string' || !body.sessionId) throw new AtlasError(400, 'MISSING_SESSION_ID', 'Faça primeiro uma cotação.');
        const offerId = Number(body.offerId);
        const res = await createLink({
            sessionId: body.sessionId,
            trip: sanitizeTrip(body.trip),
            language: language(body.language),
            ...(Number.isInteger(offerId) && offerId > 0 ? { offerId } : {}),
            clickRef: 'pridefly-teste-api'
        });
        return json(res);
    } catch (e) {
        return errorResponse(e);
    }
};
