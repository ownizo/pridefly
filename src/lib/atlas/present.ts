import type { AtlasGuarantee, AtlasOffer, AtlasQuoteResponse } from './types';

/**
 * Converte as respostas da API HelloSafe para o que o servidor MCP devolve aos assistentes de IA.
 * Regras (revisão da OpenAI, dez. 2026):
 *  - só campos de uma lista fechada: nada do objeto em bruto chega ao assistente;
 *  - as condições da seguradora (franchiseDetails) vêm por vezes com notas internas da HelloSafe
 *    (ex.: «Décision d'Edouard, 18/11/2026», «Politique relue le 29/10/2026», «(contrat 7623)»):
 *    as frases com nomes ligados a decisões, datas de revisão ou números de referência internos são retiradas;
 *  - a franquia é sempre indicada (valor numérico ou "unspecified"), nunca omitida.
 */

const MAX_DETAILS = 1500;

// Datas (18/11/2026, 19/10, 2026-11-18) — numa condição de apólice, uma data é quase sempre uma nota interna de revisão.
const DATE = /\b\d{1,2}[/.-]\d{1,2}(?:[/.-]\d{2,4})?\b|\b(?:19|20)\d{2}-\d{2}-\d{2}\b/;
// Vocabulário de notas internas (decisão, revisão, validação, substituição) em FR, EN, PT, ES, DE, IT.
const INTERNAL = /\b(?:(?:d[ée]cision|decis[aã]o|decisi[oó]n|entscheidung|decisione)\s+(?:d['’]\s?|de |by |of |von |di )[A-ZÀ-Ý]|relu|relue|revu|revue|reviewed|revisad[oa]|revist[oa]|überprüft|gepr[üu]ft|valid[ée]e? par|approved by|aprovad[oa] por|aprobad[oa] por|remplace|replaces|substitui|sustituye|ersetzt|interne?|internal|jira|slack|question|lecture retenue|reading adopted)\b/i;
// Nome próprio seguido de um número de pedido interno: «Pauline 21152» (não apanha anos como «Trotter 2026»).
const NAME_NUMBER = /\b[A-ZÀ-Ý][a-zà-ÿ]+\s+(?!(?:19|20)\d{2}\b)\d{4,}\b/;
// Números de referência internos: «contrat 7623», «réf. 123», «n° 4567», «#123», «ref 98765».
const REFERENCE = /\b(?:contrat|contract|contrato|vertrag|polic[ey]|police|ap[oó]lice|p[oó]liza|r[ée]f(?:[ée]rence)?|ref(?:erence)?|n[°º]|nr|num[ée]ro|number|dossier interne)\.?\s*[:#]?\s*\d{3,}\b|#\s*\d+/i;
// Nome próprio associado a uma decisão («Décision d'Edouard»): apanhado pelo vocabulário acima e pela data.
const isInternal = (s: string) => {
    const t = s.replace(/\b24\s*\/\s*7\b/g, ''); // «24/7» não é uma data
    return DATE.test(t) || INTERNAL.test(t) || REFERENCE.test(t) || NAME_NUMBER.test(t);
};

/** Limpa as condições da seguradora para mostrar ao viajante. Devolve undefined se não sobrar nada. */
export function cleanConditions(text: string | null | undefined): string | undefined {
    if (!text || typeof text !== 'string') return undefined;
    let t = text.replace(/\s+/g, ' ').trim();
    // Parênteses com referências internas ou datas: «(contrat 7623)», «(remplace celle du 19/10)».
    t = t.replace(/\s*\(([^()]*)\)/g, (m, inner: string) => (isInternal(inner) ? '' : m));
    // Abreviaturas («art. 3», «cf. ponto», «Abs. 2») não terminam frases.
    t = t.replace(/\b(art|arts|cf|ex|p|pp|ch|chap|n|nr|no|abs|ziff|e\.g|i\.e|etc|vol|max|min|env|approx|incl)\.\s/gi, '$1.\u2060');
    const sentences = t.split(/(?<=[.!?;])\s+(?=[A-ZÀ-Ý«"(\d€$£])/);
    const kept = sentences.filter((s) => !isInternal(s)).join(' ').replace(/\u2060/g, ' ').trim();
    if (!kept) return undefined;
    return kept.length > MAX_DETAILS ? kept.slice(0, MAX_DETAILS).replace(/\s+\S*$/, '') + '…' : kept;
}

const isHttps = (u: unknown): u is string => typeof u === 'string' && /^https:\/\//.test(u);
const strings = (a: unknown): string[] | undefined => {
    if (!Array.isArray(a)) return undefined;
    const out = a.filter((x): x is string => typeof x === 'string').map((x) => cleanConditions(x)).filter((x): x is string => !!x);
    return out.length ? out : undefined;
};

export interface CoverView {
    cover: string;
    state: string;
    limit: number | null;
    excess: number | 'unspecified';
    conditions?: string;
}

function cover(slug: string, g: AtlasGuarantee): CoverView {
    const conditions = cleanConditions(g.franchiseDetails);
    return {
        cover: slug,
        state: String(g.state),
        limit: typeof g.value === 'number' ? g.value : null,
        excess: typeof g.franchise === 'number' ? g.franchise : 'unspecified',
        ...(conditions ? { conditions } : {})
    };
}

export function presentOffer(o: AtlasOffer) {
    const covered: CoverView[] = [];
    const notCovered: string[] = [];
    for (const [slug, g] of Object.entries(o.guarantees ?? {})) {
        if (!g || typeof g !== 'object') continue;
        if (g.state === 'not_available' || g.state === 'excluded') notCovered.push(slug);
        else covered.push(cover(slug, g));
    }
    return {
        offerId: o.id,
        name: o.name ?? null,
        plan: o.plan ?? null,
        insurer: o.insurer?.name ?? null,
        price: { amount: o.price?.amount, currency: o.price?.currency, isStartingPrice: !!o.price?.isStartingPrice, period: o.price?.period ?? null },
        coverCurrency: o.guaranteeCurrency,
        covers: covered,
        notCovered,
        included: strings(o.highlights?.included),
        excluded: strings(o.highlights?.excluded),
        documents: {
            ipid: isHttps(o.documents?.ipidUrl) ? o.documents!.ipidUrl : null,
            terms: isHttps(o.documents?.cgvUrl) ? o.documents!.cgvUrl : null
        }
    };
}

export function presentQuote(q: AtlasQuoteResponse) {
    return {
        mode: q.mode,
        ...(q.mode === 'sandbox' ? { notice: 'Sandbox mode: prices are test data, not real offers.' } : {}),
        sessionId: q.sessionId,
        // O mesmo pedido de viagem (sem dados pessoais além das idades), necessário para get_purchase_link.
        trip: q.trip,
        expiresAt: q.quote?.expiresAt ?? null,
        conditionsNote: 'Cover conditions are the insurer’s wording and may be in another language. The policy documents (IPID and terms) prevail; read them before buying.',
        offers: (q.offers ?? []).map(presentOffer)
    };
}
