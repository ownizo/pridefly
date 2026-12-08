import type { APIRoute } from 'astro';
import { atlasCredentials, keyModeOf } from '../../../lib/atlas/client';
import { env } from '../../../lib/atlas/env';
import { json } from '../../../lib/atlas/test-guard';

export const prerender = false;

/** Estado da configuração, sem segredos: diz só se as variáveis existem e se a chave é sandbox ou live. */
export const GET: APIRoute = () => {
    const creds = atlasCredentials();
    return json({
        ok: true,
        atlasConfigured: !!creds,
        keyMode: keyModeOf(creds?.keyId),
        testTokenConfigured: !!env('ATLAS_TEST_PAGE_TOKEN'),
        webhookConfigured: !!env('ATLAS_WEBHOOK_SECRET')
    });
};
