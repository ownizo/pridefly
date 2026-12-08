import type { APIRoute } from 'astro';
import { createQuote } from '../../../lib/atlas/client';
import { errorResponse, json, readJson, testGuard } from '../../../lib/atlas/test-guard';
import { language, sanitizeTrip } from './_trip';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
    const denied = testGuard(request);
    if (denied) return denied;
    try {
        const body = await readJson(request);
        const res = await createQuote({ trip: sanitizeTrip(body.trip), language: language(body.language), ...(typeof body.sessionId === 'string' && body.sessionId ? { sessionId: body.sessionId } : {}) });
        return json(res);
    } catch (e) {
        return errorResponse(e);
    }
};
