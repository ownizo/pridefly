import type { APIRoute } from 'astro';
import { json, testGuard } from '../../../lib/atlas/test-guard';
import { recentWebhooks } from '../../../lib/atlas/webhook-log';

export const prerender = false;

/** Últimos webhooks recebidos por esta instância (memória temporária, só para testes). */
export const GET: APIRoute = ({ request }) => {
    const denied = testGuard(request);
    if (denied) return denied;
    return json({ ok: true, note: 'Memória temporária por instância do servidor: pode estar vazia mesmo que tenham chegado webhooks.', events: recentWebhooks() });
};
