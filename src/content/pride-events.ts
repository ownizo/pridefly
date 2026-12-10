// Páginas de eventos Pride (uma por evento e por língua), geradas a partir de um modelo por língua
// e dos factos de cada evento (src/content/pride/{pt,en,es,fr,de}.ts).
// Datas e fontes revistas a 2026-12-10. Só se escrevem datas de 2027 publicadas pelo organizador ou por um site oficial;
// o resto fica como "costuma ser em…", com a fonte.
import type { Guide, Source } from './types';
import type { Locale } from '../routes';

export type PrideEventFacts = {
    /** Nome do evento, ex.: "Maspalomas Pride". */
    name: string;
    /** Cidade e país, ex.: "Maspalomas, Gran Canaria (Spain)". */
    place: string;
    /** true quando as datas de 2027 foram confirmadas pelo organizador. */
    confirmed: boolean;
    /** Frase curta com as datas, para a caixa de resposta e a FAQ. */
    datesShort: string;
    intro: string;
    dates: string[];
    tips: string[];
    /** Nota opcional sobre cancelamentos/mudanças já ocorridos (factual, com fonte). */
    changeNote?: string;
    sources: Source[];
};

export type PrideTemplate = {
    title: (f: PrideEventFacts) => string;
    metaTitle: (f: PrideEventFacts) => string;
    description: (f: PrideEventFacts) => string;
    answerH: string;
    answer: (f: PrideEventFacts) => string;
    whenH: (f: PrideEventFacts) => string;
    coverH: (f: PrideEventFacts) => string;
    cover: string[];
    changeH: string;
    change: string;
    tipsH: (f: PrideEventFacts) => string;
    moreH: string;
    more: (destLink: string | undefined) => string;
    midTitle: (f: PrideEventFacts) => string;
    midText: string;
    faqTitle: string;
    faqWhen: (f: PrideEventFacts) => string;
    faqNeed: (f: PrideEventFacts) => { q: string; a: string };
    faqCancel: (f: PrideEventFacts) => { q: string; a: string };
    faqPhone: (f: PrideEventFacts) => { q: string; a: string };
    sourcesTitle: string;
    sourcesNote: string;
    reviewed: string;
};

export function buildPrideGuide(t: PrideTemplate, f: PrideEventFacts, dest?: string): Guide {
    return {
        title: t.title(f),
        metaTitle: t.metaTitle(f),
        description: t.description(f),
        intro: f.intro,
        answer: { h: t.answerH, p: t.answer(f) },
        midCta: { after: 1, title: t.midTitle(f), text: t.midText },
        blocks: [
            { h: t.whenH(f), list: f.dates },
            { h: t.coverH(f), list: t.cover },
            { h: t.changeH, p: f.changeNote ? [t.change, f.changeNote] : [t.change] },
            { h: t.tipsH(f), list: f.tips },
            { h: t.moreH, p: [t.more(dest)] }
        ],
        faq: {
            title: t.faqTitle,
            items: [
                { q: t.faqWhen(f), a: f.datesShort },
                t.faqNeed(f),
                t.faqCancel(f),
                t.faqPhone(f)
            ]
        },
        sources: { title: t.sourcesTitle, items: f.sources, note: t.sourcesNote },
        reviewed: t.reviewed,
        modified: '2026-12-10',
        related: ['pride', 'cancellation', 'baggage']
    };
}

export type PrideLocale = { t: PrideTemplate; events: Record<string, PrideEventFacts> };
export const prideGuides = (l: PrideLocale, dests: Record<string, string | undefined>): Record<string, Guide> =>
    Object.fromEntries(Object.entries(l.events).map(([k, f]) => [k, buildPrideGuide(l.t, f, dests[k])]));
export type { Locale };
