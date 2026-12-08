/**
 * Registo em memória dos últimos webhooks de vendas (sem base de dados).
 * Nas Netlify Functions a memória é por instância e temporária: serve só para testes.
 * Guarda apenas campos da venda, sem dados pessoais do viajante.
 */
export interface WebhookLogEntry {
    receivedAt: string;
    id: string;
    type: string;
    liveMode: boolean | null;
    orderId: string | null;
    status: string | null;
    reason: string | null;
    insurer: string | null;
    offerId: number | null;
    clickRef: string | null;
    premium: unknown;
    commission: unknown;
}

const MAX = 50;
const entries: WebhookLogEntry[] = [];

export function recordWebhook(e: WebhookLogEntry): boolean {
    if (entries.some((x) => x.id === e.id)) return false; // entrega repetida
    entries.unshift(e);
    entries.length = Math.min(entries.length, MAX);
    return true;
}

export const recentWebhooks = (): WebhookLogEntry[] => entries.slice();
