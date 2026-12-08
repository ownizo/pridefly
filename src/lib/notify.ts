import { env } from './atlas/env';

function escape(s: string): string {
    return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

/**
 * Envia um email interno via Resend (como no Voyelis).
 * Precisa de RESEND_API_KEY, NOTIFY_FROM (remetente num domínio verificado no Resend) e NOTIFY_TO (um ou mais, separados por vírgulas).
 * Nunca lança erro: uma falha de email não pode fazer falhar o webhook. As falhas ficam no log da função.
 */
export async function sendInternalEmail(subject: string, rows: [string, string][]): Promise<boolean> {
    const apiKey = env('RESEND_API_KEY');
    const from = env('NOTIFY_FROM');
    const to = env('NOTIFY_TO');
    const missing = [!apiKey && 'RESEND_API_KEY', !from && 'NOTIFY_FROM', !to && 'NOTIFY_TO'].filter(Boolean);
    if (missing.length) {
        console.warn('[notify] Email não enviado: faltam as variáveis', missing.join(', '));
        return false;
    }
    const html = `<h2>${escape(subject)}</h2><table cellpadding="6">${rows
        .map(([k, v]) => `<tr><td><strong>${escape(k)}</strong></td><td>${escape(v)}</td></tr>`)
        .join('')}</table>`;
    try {
        const res = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ from, to: to!.split(',').map((s) => s.trim()).filter(Boolean), subject, html }),
            signal: AbortSignal.timeout(6000)
        });
        if (!res.ok) {
            console.warn('[notify] Resend respondeu', res.status, (await res.text()).slice(0, 300));
            return false;
        }
        console.log('[notify] Email enviado:', subject);
        return true;
    } catch (err) {
        console.warn('[notify] Falha no envio do email:', (err as Error).message);
        return false;
    }
}
