import { createHash, timingSafeEqual } from 'node:crypto';
import { AtlasError } from './client';
import { env } from './env';

/**
 * Protege as rotas da página de teste: exigem o cabeçalho `x-test-token` igual a ATLAS_TEST_PAGE_TOKEN.
 * Sem a variável definida, as rotas recusam tudo (503). Evita que um visitante gaste a quota ou crie links.
 */
export function testGuard(request: Request): Response | undefined {
    const expected = env('ATLAS_TEST_PAGE_TOKEN');
    if (!expected) return json({ ok: false, error: 'TEST_PAGE_DISABLED', message: 'ATLAS_TEST_PAGE_TOKEN não está definido no servidor.' }, 503);
    const given = request.headers.get('x-test-token') ?? '';
    const a = createHash('sha256').update(given).digest();
    const b = createHash('sha256').update(expected).digest();
    if (!given || !timingSafeEqual(a, b)) return json({ ok: false, error: 'BAD_TEST_TOKEN', message: 'Token de teste inválido.' }, 401);
    return undefined;
}

export function json(data: unknown, status = 200): Response {
    return new Response(JSON.stringify(data), {
        status,
        headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' }
    });
}

/** Converte um erro em resposta JSON, sem nunca incluir credenciais. */
export function errorResponse(e: unknown): Response {
    if (e instanceof AtlasError) return json({ ok: false, error: e.code, status: e.status, detail: typeof e.detail === 'string' ? e.detail : e.detail ?? null }, e.status >= 400 && e.status < 600 ? e.status : 502);
    const name = e instanceof Error ? e.name : 'Error';
    return json({ ok: false, error: name === 'TimeoutError' ? 'ATLAS_TIMEOUT' : 'INTERNAL_ERROR' }, name === 'TimeoutError' ? 504 : 500);
}

export async function readJson(request: Request): Promise<any> {
    try {
        return await request.json();
    } catch {
        throw new AtlasError(400, 'BAD_JSON');
    }
}
