import type { APIRoute } from 'astro';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { z } from 'zod';
import { createLink, createQuote } from '../lib/atlas/client';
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

const result = (data: unknown) => ({ content: [{ type: 'text' as const, text: JSON.stringify(data) }] });

function serverForRequest() {
    const server = new McpServer({ name: 'pridefly', version: '1.0.0' }, {
        instructions: 'PrideFly publishes LGBTQ+ travel guides. HelloSafe handles insurance and checkout. Always report excesses per cover; if missing, say unspecified. Label sandbox prices as test data. Never infer eligibility or request sensitive traveller information.'
    });
    server.registerTool('compare_travel_insurance', {
        description: 'Get HelloSafe offers with prices, cover, excesses and policy documents. Use the actual country of residence and traveller ages. Keep the session ID and trip for a selected offer.',
        inputSchema: { trip: tripSchema, language },
        annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true }
    }, async ({ trip, language }) => {
        const quote = await createQuote({ trip, language });
        return result({ mode: quote.mode, sessionId: quote.sessionId, trip: quote.trip, expiresAt: quote.quote?.expiresAt, offers: quote.offers });
    });
    server.registerTool('get_purchase_link', {
        description: 'After the user chooses an offer, create its HelloSafe checkout link using the same trip, language and session ID. The traveller completes the purchase on HelloSafe.',
        inputSchema: { sessionId: z.string().min(1).max(512), offerId: z.number().int().positive(), trip: tripSchema, language },
        annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true }
    }, async args => {
        const link = await createLink({ ...args, clickRef: 'pridefly-mcp' });
        return result({ mode: link.mode, url: link.url, offerId: link.offerId, expiresAt: link.expiresAt });
    });
    server.registerTool('read_travel_guide', {
        description: 'List PrideFly topics and destinations, or read one by its exact key, in the chosen language.',
        inputSchema: { language, key: z.string().max(80).optional() },
        annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false }
    }, async ({ language, key }) => {
        const c = CONTENT[language];
        const topics = GUIDES.map(g => ({ key: g.key, title: c.guides[g.key].title, url: SITE + guidePath(language, g.key) }));
        const cities = DESTINATIONS.map(d => ({ key: d.key, title: c.destinations[d.key].name, url: SITE + destPath(language, d.key) }));
        if (!key) return result([...topics, ...cities]);
        const topic = topics.find(t => t.key === key);
        if (topic) {
            const guide = c.guides[key];
            return result({ ...topic, intro: plain(guide.intro), sections: guide.blocks.map(b => ({ heading: b.h, paragraphs: b.p?.map(plain), items: b.list?.map(plain) })) });
        }
        const city = cities.find(d => d.key === key);
        if (city) return result({ ...c.destinations[key], ...city });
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
