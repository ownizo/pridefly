import type { APIRoute } from 'astro';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { z } from 'zod';
import { AtlasError, createLink, createQuote } from '../lib/atlas/client';
import { presentQuote } from '../lib/atlas/present';
import { CONTENT, plain } from '../content';
import { SITE, LOCALES, GUIDES, DESTINATIONS, guidePath, destPath } from '../routes';

export const prerender = false;
const language = z.enum(LOCALES).default('en');
const country = z.string().regex(/^[A-Z]{2}$/);
const tripSchema = z.object({
    intent: z.enum(['forTourism', 'schengenArea', 'annual', 'studyInternship', 'whv', 'cruise', 'digitalNomad', 'expat', 'groupTravel', 'humanitarian', 'auPair', 'cancellation']),
    startDate: z.string().date(), endDate: z.string().date(),
    countryResidence: country, stateResidence: country.optional(),
    arrivalCountries: z.array(country).min(1).max(20),
    travellers: z.array(z.object({ age: z.number().int().min(0).max(120) }).strict()).min(1).max(50),
    tripPrice: z.number().nonnegative().optional(), currency: z.string().regex(/^[A-Z]{3}$/).optional(),
    tripBoughtDate: z.string().date().optional(), isAnnual: z.boolean().optional(),
    shouldCoverCancellation: z.boolean().optional(), shouldCoverExtremeSports: z.boolean().optional()
}).strict().refine(t => t.endDate >= t.startDate, 'End date must be on or after departure.');

export const MCP_VERSION = '1.1.0';
const result = (data: unknown) => ({ content: [{ type: 'text' as const, text: JSON.stringify(data) }] });

/** Erro para o assistente, sem detalhes internos da API nem credenciais. Nada é escrito nos logs (sem dados da viagem). */
function failure(e: unknown) {
    const code = e instanceof AtlasError ? e.code : e instanceof Error && e.name === 'TimeoutError' ? 'TIMEOUT' : 'UNAVAILABLE';
    const invalid = e instanceof AtlasError && e.status >= 400 && e.status < 500 && e.status !== 401 && e.status !== 403 && e.status !== 429;
    const message = invalid
        ? 'HelloSafe could not price this trip with these details (' + code + '). Check the dates, countries and ages, or try another trip type.'
        : 'The HelloSafe service is temporarily unavailable. Please try again in a moment, or compare on https://pridefly.com.';
    return { ...result({ error: code, message }), isError: true };
}

function serverForRequest() {
    const server = new McpServer({ name: 'pridefly', version: MCP_VERSION }, {
        instructions: 'PrideFly publishes LGBTQ+ travel guides and is a marketing platform, not an insurer or broker. HelloSafe (the insurance intermediary) handles quotes, purchase, payment and claims. Always report the excess of each cover; if it is missing, say unspecified. Label sandbox prices as test data. Ask only for the trip details in the tool schema: never ask for or send names, contact details, health information, sexual orientation or gender identity, and never infer eligibility. The policy documents (IPID and terms) prevail over summaries.'
    });
    server.registerTool('compare_travel_insurance', {
        description: 'Get HelloSafe travel insurance offers with prices, cover, excesses and policy documents. Needs only trip details: trip type, dates, country of residence, destination countries and traveller ages (no names, contact or health details). Keep the returned sessionId and trip to request a purchase link for the chosen offer.',
        inputSchema: { trip: tripSchema, language },
        annotations: { title: 'Compare travel insurance', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true }
    }, async ({ trip, language }) => {
        try {
            return result(presentQuote(await createQuote({ trip, language })));
        } catch (e) {
            return failure(e);
        }
    });
    server.registerTool('get_purchase_link', {
        description: 'Only after the user explicitly chooses an offer: create its HelloSafe purchase link using the same trip, language and sessionId returned by compare_travel_insurance. Nothing is bought or paid here; the traveller reviews and completes the purchase on HelloSafe.',
        inputSchema: { sessionId: z.string().min(1).max(512), offerId: z.number().int().positive(), trip: tripSchema, language },
        annotations: { title: 'Get HelloSafe purchase link', readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true }
    }, async args => {
        try {
            const link = await createLink({ ...args, clickRef: 'pridefly-mcp' });
            const url = /^https:\/\//.test(link.url) ? link.url : null;
            if (!url) return failure(new AtlasError(502, 'NO_LINK'));
            return result({ mode: link.mode, url, offerId: link.offerId, expiresAt: link.expiresAt ?? null, note: 'The purchase, payment and policy are handled by HelloSafe and the insurer.' });
        } catch (e) {
            return failure(e);
        }
    });
    server.registerTool('read_travel_guide', {
        description: 'List PrideFly topics and destinations, or read one by its exact key, in the chosen language.',
        inputSchema: { language, key: z.string().max(80).optional() },
        annotations: { title: 'Read PrideFly travel guide', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }
    }, async ({ language, key }) => {
        const c = CONTENT[language];
        const topics = GUIDES.map(g => ({ key: g.key, title: c.guides[g.key].title, url: SITE + guidePath(language, g.key) }));
        const cities = DESTINATIONS.map(d => ({ key: d.key, title: c.destinations[d.key].name, url: SITE + destPath(language, d.key) }));
        if (!key) return result([...topics, ...cities]);
        const topic = topics.find(t => t.key === key);
        if (topic) {
            const guide = c.guides[key];
            return result({
                ...topic,
                intro: plain(guide.intro),
                ...(guide.answer ? { answer: { heading: guide.answer.h, text: plain(guide.answer.p) } } : {}),
                sections: guide.blocks.map(b => ({ heading: b.h, paragraphs: b.p?.map(plain), items: b.list?.map(plain) })),
                ...(guide.faq ? { faq: guide.faq.items.map(f => ({ question: f.q, answer: plain(f.a) })) } : {})
            });
        }
        const city = cities.find(d => d.key === key);
        if (city) {
            const d = c.destinations[key];
            return result({ ...city, country: d.country, summary: plain(d.summary), intro: plain(d.intro), lgbtq: plain(d.lgbt), whenToGo: plain(d.when), entry: plain(d.entry), insurance: d.insurance.map(plain) });
        }
        return { ...result('Unknown key. Omit key to list available guides.'), isError: true };
    });
    return server;
}

export const POST: APIRoute = async ({ request, url }) => {
    const origin = request.headers.get('origin');
    if (origin && origin !== url.origin) return new Response(null, { status: 403 });
    const server = serverForRequest();
    const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    try {
        await server.connect(transport);
        return await transport.handleRequest(request);
    } finally {
        await server.close();
    }
};

export const GET: APIRoute = () => new Response(null, { status: 405, headers: { Allow: 'POST' } });
