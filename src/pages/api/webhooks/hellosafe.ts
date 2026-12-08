import type { APIRoute } from 'astro';
import { verifyAtlasWebhook } from '../../../lib/atlas/client';
import { env } from '../../../lib/atlas/env';
import { recordWebhook } from '../../../lib/atlas/webhook-log';
import { sendInternalEmail } from '../../../lib/notify';

export const prerender = false;

/**
 * Webhook de vendas HelloSafe Atlas (sale.confirmed / sale.cancelled).
 * Configurar no painel HelloSafe → Técnico → Webhooks com o URL https://pridefly.com/api/webhooks/hellosafe
 * e guardar o segredo em ATLAS_WEBHOOK_SECRET. Responder 2xx em menos de 10 s; entregas repetidas são ignoradas pelo id.
 * Sem base de dados: regista um resumo da venda (sem dados pessoais) no log e em memória e envia um email interno
 * via Resend (RESEND_API_KEY, NOTIFY_FROM, NOTIFY_TO), como no Voyelis.
 */
export const POST: APIRoute = async ({ request }) => {
    const secret = env('ATLAS_WEBHOOK_SECRET');
    if (!secret) return new Response('Webhook not configured', { status: 503 });

    const raw = await request.text(); // corpo em bruto: a assinatura é calculada sobre estes bytes
    const ok = verifyAtlasWebhook(raw, request.headers.get('x-atlas-timestamp'), request.headers.get('x-atlas-signature'), secret);
    if (!ok) return new Response('Invalid signature', { status: 401 });

    let event: any;
    try {
        event = JSON.parse(raw);
    } catch {
        return new Response('Invalid JSON', { status: 400 });
    }
    const id = String(event?.id ?? request.headers.get('x-atlas-event-id') ?? '');
    if (!id) return new Response('Event without id', { status: 400 });

    const d = event.data ?? {};
    const isNew = recordWebhook({
        receivedAt: new Date().toISOString(),
        id,
        type: String(event.type ?? 'unknown'),
        liveMode: typeof (event.livemode ?? event.liveMode) === 'boolean' ? (event.livemode ?? event.liveMode) : null,
        orderId: d.orderId ?? null,
        status: d.status ?? null,
        reason: d.reason ?? null,
        insurer: d.insurer ?? null,
        offerId: d.offerId ?? null,
        clickRef: d.clickRef ?? null,
        premium: d.premium ?? null,
        commission: d.commission ?? null
    });
    console.log(`[hellosafe-webhook] ${event.type} ${id} order=${d.orderId ?? '-'} status=${d.status ?? '-'} live=${event.livemode ?? event.liveMode}${isNew ? '' : ' (repetido)'}`);
    if (isNew) {
        const money = (m: any) => (m && typeof m === 'object' ? `${m.amount ?? '—'} ${m.currency ?? ''}`.trim() : m != null ? String(m) : '—');
        const live = event.livemode ?? event.liveMode;
        await sendInternalEmail(`PrideFly · HelloSafe: ${event.type}${live === false ? ' (teste)' : ''}`, [
            ['Evento', `${event.type} · ${id}`],
            ['Encomenda', String(d.orderId ?? '—')],
            ['Referência da cotação', String(d.clickRef ?? '—')],
            ['Seguradora', String(d.insurer ?? '—')],
            ['Prémio', money(d.premium)],
            ['Pago pelo cliente', money(d.paid)],
            ['Comissão', money(d.commission)],
            ['Estado', `${d.status ?? '—'}${d.reason ? ` (${d.reason})` : ''}`],
            ['Data', String(d.occurredAt ?? event.createdAt ?? '—')],
            ['Modo', live === false ? 'Teste' : live === true ? 'Produção' : '—']
        ]);
    }
    return new Response('ok', { status: 200 });
};
