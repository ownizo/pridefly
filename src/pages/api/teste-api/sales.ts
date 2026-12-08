import type { APIRoute } from 'astro';
import { listSales } from '../../../lib/atlas/client';
import { errorResponse, json, testGuard } from '../../../lib/atlas/test-guard';

export const prerender = false;

export const GET: APIRoute = async ({ request, url }) => {
    const denied = testGuard(request);
    if (denied) return denied;
    try {
        const p = url.searchParams;
        const status = p.get('status');
        const limit = Number(p.get('limit') ?? 20);
        const res = await listSales({
            since: /^\d{4}-\d{2}-\d{2}/.test(p.get('since') ?? '') ? p.get('since')! : undefined,
            status: status === 'pending' || status === 'validated' || status === 'cancelled' ? status : undefined,
            cursor: p.get('cursor') || undefined,
            limit: Number.isInteger(limit) && limit >= 1 && limit <= 500 ? limit : 20
        });
        return json(res);
    } catch (e) {
        return errorResponse(e);
    }
};
