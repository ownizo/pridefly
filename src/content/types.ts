export type Block = { h: string; p?: string[]; list?: string[] };
export type Destination = {
    name: string; country: string; summary: string; metaTitle: string;
    intro: string; lgbt: string; when: string; entry: string; insurance: string[];
};
export type Guide = { title: string; metaTitle: string; description: string; intro: string; blocks: Block[] };
export type SimplePage = { title: string; metaTitle: string; description: string; updated?: string; blocks: Block[] };
export type LegalPages = { legal: SimplePage; privacy: SimplePage; terms: SimplePage };
export type Content = {
    ui: {
        nav: { destinations: string; guides: string; compare: string; about: string };
        skip: string; language: string; reviewed: string; readMore: string; home: string;
        tags: Record<'capital' | 'beach' | 'city' | 'events', string>;
        regions: Record<'europe' | 'americas' | 'asia', string>;
        footerNote: string; footerLegal: string; footerPrivacy: string; footerTerms: string; rights: string;
        notFoundTitle: string; notFoundText: string;
    };
    home: {
        metaTitle: string; description: string; kicker: string; h1: string; lead: string;
        ctaCompare: string; ctaGuides: string;
        helpTitle: string; help: { t: string; d: string }[];
        destTitle: string; destLead: string; guidesTitle: string; guidesLead: string;
        compareTitle: string; compareText: string; compareCta: string;
        excessTitle: string; excessText: string;
        trustTitle: string; trust: string[];
    };
    destIndex: { metaTitle: string; description: string; h1: string; lead: string; capitalsTitle: string; cautionTitle: string; cautionText: string };
    destPage: { lgbt: string; when: string; entry: string; insurance: string; excessTitle: string; excessText: string; sources: string; related: string; ctaTitle: string; ctaText: string };
    guidesIndex: { metaTitle: string; description: string; h1: string; lead: string };
    compare: {
        metaTitle: string; description: string; h1: string; lead: string; badge: string;
        /** Quem fornece o comparador (HelloSafe, mediador) e o papel da PrideFly. Aceita ligações [texto](page:chave). */
        partner: string;
        /** Legenda por baixo do widget; {0} = ligação "HelloSafe". */
        credit: string;
        excessTitle: string; excessText: string;
        willTitle: string; will: string[]; meanwhileTitle: string; meanwhile: string;
    };
    about: SimplePage; legal: SimplePage; privacy: SimplePage; terms: SimplePage;
    destinations: Record<string, Destination>;
    guides: Record<string, Guide>;
};
