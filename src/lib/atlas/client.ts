import { createHmac, timingSafeEqual } from 'node:crypto';
import { env } from './env';
import type { AtlasLinkRequest, AtlasLinkResponse, AtlasMetaResponse, AtlasQuoteRequest, AtlasQuoteResponse, AtlasSalesQuery, AtlasSalesResponse } from './types';

/**
 * Cliente HelloSafe Atlas (Travel Insurance API), só para o servidor.
 * - Pedidos assinados (esquema v2): meta, cotações, links de subscrição e vendas.
 * - Verificação dos webhooks de vendas (esquema v1).
 * Reutilizável pelo futuro servidor MCP da PrideFly: não depende de Astro nem do browser.
 * Documentação: https://atlas.hellosafe.com/platform/api/documentation · Spec: https://atlas.hellosafe.com/openapi.json
 * O segredo de assinatura nunca pode chegar ao browser, ao repositório nem aos logs.
 */

export const ATLAS_BASE_URL = 'https://atlas.hellosafe.com';

export class AtlasError extends Error {
    constructor(
        public readonly status: number,
        public readonly code: string,
        public readonly detail?: unknown
    ) {
        super(`Atlas ${status} ${code}`);
    }
}

export interface AtlasCredentials {
    keyId: string;
    secret: string;
    baseUrl: string;
}

export type AtlasKeyMode = 'sandbox' | 'live' | 'unknown';

/** ATLAS_KEY_ID (ak_test_… ou ak_live_…) e ATLAS_SIGNING_SECRET, definidos no Netlify ou no .env local. */
export function atlasCredentials(): AtlasCredentials | undefined {
    const keyId = env('ATLAS_KEY_ID');
    const secret = env('ATLAS_SIGNING_SECRET');
    if (!keyId || !secret) return undefined;
    return { keyId, secret, baseUrl: env('ATLAS_BASE_URL') ?? ATLAS_BASE_URL };
}

/** Modo da chave pelo prefixo do key id (ak_test_ = sandbox, ak_live_ = produção). */
export function keyModeOf(keyId: string | undefined): AtlasKeyMode {
    if (!keyId) return 'unknown';
    if (keyId.startsWith('ak_test_')) return 'sandbox';
    if (keyId.startsWith('ak_live_')) return 'live';
    return 'unknown';
}

/** Key id mascarado para mostrar (prefixo + últimos 4 caracteres). */
export function maskKeyId(keyId: string | undefined): string | undefined {
    if (!keyId) return undefined;
    const prefix = keyId.match(/^ak_(test|live)_/)?.[0] ?? '';
    return `${prefix}…${keyId.slice(-4)}`;
}

/** Mensagem assinada v2: `${ts}.${METHOD}.${pathname}.${rawBody}` (GET: corpo vazio; a query string não é assinada). */
export function signV2(secret: string, ts: string, method: string, pathname: string, rawBody: string): string {
    return 'v2=' + createHmac('sha256', secret).update(`${ts}.${method}.${pathname}.${rawBody}`).digest('hex');
}

export async function atlasRequest<T>(
    creds: AtlasCredentials,
    method: 'GET' | 'POST',
    pathname: string,
    options: { body?: unknown; query?: Record<string, string | number | undefined>; timeoutMs?: number } = {}
): Promise<T> {
    // Serializar uma vez e enviar exatamente a string que foi assinada.
    const rawBody = method === 'POST' ? JSON.stringify(options.body ?? {}) : '';
    const ts = Math.floor(Date.now() / 1000).toString();
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(options.query ?? {})) if (v !== undefined && v !== '') qs.set(k, String(v));
    const url = creds.baseUrl + pathname + (qs.size ? `?${qs}` : '');
    const res = await fetch(url, {
        method,
        headers: {
            ...(method === 'POST' ? { 'content-type': 'application/json' } : {}),
            accept: 'application/json',
            'x-atlas-key-id': creds.keyId,
            'x-atlas-timestamp': ts,
            'x-atlas-signature': signV2(creds.secret, ts, method, pathname, rawBody)
        },
        body: method === 'POST' ? rawBody : undefined,
        signal: AbortSignal.timeout(options.timeoutMs ?? 25000)
    });
    const text = await res.text();
    let data: any;
    try {
        data = text ? JSON.parse(text) : {};
    } catch {
        throw new AtlasError(res.status, 'NON_JSON_RESPONSE', text.slice(0, 200));
    }
    if (!res.ok || data?.ok === false) {
        const err = data?.error;
        throw new AtlasError(
            res.status,
            String((typeof err === 'object' ? err?.code : err) ?? data?.code ?? `HTTP_${res.status}`),
            (typeof err === 'object' ? err?.message : undefined) ?? data?.message ?? data?.detail ?? data?.field
        );
    }
    return data as T;
}

/** Operações da Travel Insurance API. Cada uma recebe as credenciais (por omissão, as do ambiente). */
function need(creds?: AtlasCredentials): AtlasCredentials {
    const c = creds ?? atlasCredentials();
    if (!c) throw new AtlasError(503, 'ATLAS_NOT_CONFIGURED', 'Defina ATLAS_KEY_ID e ATLAS_SIGNING_SECRET.');
    return c;
}

export const getMeta = (creds?: AtlasCredentials) => atlasRequest<AtlasMetaResponse>(need(creds), 'GET', '/api/v1/travel/meta');

export const createQuote = (req: AtlasQuoteRequest, creds?: AtlasCredentials) =>
    atlasRequest<AtlasQuoteResponse>(need(creds), 'POST', '/api/v1/travel/quotes', { body: req, timeoutMs: 30000 });

export const createLink = (req: AtlasLinkRequest, creds?: AtlasCredentials) =>
    atlasRequest<AtlasLinkResponse>(need(creds), 'POST', '/api/v1/travel/links', { body: req });

export const listSales = (query: AtlasSalesQuery = {}, creds?: AtlasCredentials) =>
    atlasRequest<AtlasSalesResponse>(need(creds), 'GET', '/api/v1/travel/sales', { query: query as Record<string, string | number | undefined> });

/**
 * Verifica a assinatura de um webhook de vendas (esquema v1):
 * `X-Atlas-Signature: v1=<hex HMAC-SHA256 de "${ts}.${rawBody}">`, com o segredo do webhook.
 * Durante uma rotação do segredo podem chegar duas assinaturas separadas por vírgula.
 */
export function verifyAtlasWebhook(rawBody: string, timestamp: string | null, signatureHeader: string | null, secret: string, toleranceSec = 300): boolean {
    if (!timestamp || !signatureHeader || !/^\d+$/.test(timestamp)) return false;
    if (Math.abs(Date.now() / 1000 - Number(timestamp)) > toleranceSec) return false;
    const expected = Buffer.from(createHmac('sha256', secret).update(`${timestamp}.${rawBody}`).digest('hex'));
    return signatureHeader
        .split(',')
        .map((s) => Buffer.from(s.trim().replace(/^v1=/, '')))
        .some((sig) => sig.length === expected.length && timingSafeEqual(sig, expected));
}
