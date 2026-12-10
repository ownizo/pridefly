// Rotas, línguas e slugs traduzidos. Tudo o que é URL sai daqui.
export const SITE = 'https://pridefly.com';
export const LOCALES = ['pt', 'en', 'es', 'fr', 'de'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_META: Record<Locale, { htmlLang: string; label: string; ogLocale: string }> = {
    pt: { htmlLang: 'pt-PT', label: 'Português', ogLocale: 'pt_PT' },
    en: { htmlLang: 'en', label: 'English', ogLocale: 'en_GB' },
    es: { htmlLang: 'es', label: 'Español', ogLocale: 'es_ES' },
    fr: { htmlLang: 'fr', label: 'Français', ogLocale: 'fr_FR' },
    de: { htmlLang: 'de', label: 'Deutsch', ogLocale: 'de_DE' }
};

type Slugs = Record<Locale, string>;
const same = (s: string): Slugs => ({ pt: s, en: s, es: s, fr: s, de: s });

export const SECTIONS = {
    destinations: { pt: 'destinos', en: 'destinations', es: 'destinos', fr: 'destinations', de: 'reiseziele' },
    guides: { pt: 'guias', en: 'guides', es: 'guias', fr: 'guides', de: 'ratgeber' },
    compare: { pt: 'comparar', en: 'compare', es: 'comparar', fr: 'comparer', de: 'vergleich' },
    about: { pt: 'sobre', en: 'about', es: 'sobre-nosotros', fr: 'a-propos', de: 'ueber-uns' },
    legal: { pt: 'aviso-legal', en: 'legal-notice', es: 'aviso-legal', fr: 'mentions-legales', de: 'impressum' },
    privacy: { pt: 'privacidade', en: 'privacy', es: 'privacidad', fr: 'confidentialite', de: 'datenschutz' },
    terms: { pt: 'termos-e-condicoes', en: 'terms-and-conditions', es: 'terminos-y-condiciones', fr: 'conditions-generales', de: 'agb' }
} satisfies Record<string, Slugs>;
export type SectionKey = keyof typeof SECTIONS;

export type DestTag = 'capital' | 'beach' | 'city' | 'events';
export const DESTINATIONS: { key: string; slug: Slugs; tags: DestTag[]; region: 'europe' | 'americas' | 'asia' }[] = [
    { key: 'lisbon', slug: { pt: 'lisboa', en: 'lisbon', es: 'lisboa', fr: 'lisbonne', de: 'lissabon' }, tags: ['capital', 'city'], region: 'europe' },
    { key: 'madrid', slug: same('madrid'), tags: ['capital', 'city', 'events'], region: 'europe' },
    { key: 'barcelona', slug: { pt: 'barcelona', en: 'barcelona', es: 'barcelona', fr: 'barcelone', de: 'barcelona' }, tags: ['city', 'beach', 'events'], region: 'europe' },
    { key: 'sitges', slug: same('sitges'), tags: ['beach', 'events'], region: 'europe' },
    { key: 'berlin', slug: { pt: 'berlim', en: 'berlin', es: 'berlin', fr: 'berlin', de: 'berlin' }, tags: ['capital', 'city', 'events'], region: 'europe' },
    { key: 'paris', slug: same('paris'), tags: ['capital', 'city'], region: 'europe' },
    { key: 'amsterdam', slug: { pt: 'amesterdao', en: 'amsterdam', es: 'amsterdam', fr: 'amsterdam', de: 'amsterdam' }, tags: ['capital', 'city', 'events'], region: 'europe' },
    { key: 'london', slug: { pt: 'londres', en: 'london', es: 'londres', fr: 'londres', de: 'london' }, tags: ['capital', 'city'], region: 'europe' },
    { key: 'new-york', slug: { pt: 'nova-iorque', en: 'new-york', es: 'nueva-york', fr: 'new-york', de: 'new-york' }, tags: ['city', 'events'], region: 'americas' },
    { key: 'miami', slug: same('miami'), tags: ['beach', 'city'], region: 'americas' },
    { key: 'gran-canaria', slug: same('gran-canaria'), tags: ['beach', 'events'], region: 'europe' },
    { key: 'mykonos', slug: same('mykonos'), tags: ['beach'], region: 'europe' },
    { key: 'rio', slug: same('rio-de-janeiro'), tags: ['beach', 'city', 'events'], region: 'americas' },
    { key: 'sao-paulo', slug: same('sao-paulo'), tags: ['city', 'events'], region: 'americas' },
    { key: 'bangkok', slug: { pt: 'banguecoque', en: 'bangkok', es: 'bangkok', fr: 'bangkok', de: 'bangkok' }, tags: ['capital', 'city'], region: 'asia' }
];

/** Eventos Pride com página própria. `dest` = página de destino relacionada (se existir). */
export const PRIDE_EVENTS: { key: string; slug: Slugs; dest?: string }[] = [
    { key: 'pride-maspalomas', slug: same('maspalomas-pride'), dest: 'gran-canaria' },
    { key: 'pride-lisbon', slug: { pt: 'marcha-orgulho-lisboa-pride', en: 'lisbon-pride', es: 'orgullo-lisboa', fr: 'marche-des-fiertes-lisbonne', de: 'lissabon-pride' }, dest: 'lisbon' },
    { key: 'europride-turin', slug: { pt: 'europride-2027-turim', en: 'europride-2027-turin', es: 'europride-2027-turin', fr: 'europride-2027-turin', de: 'europride-2027-turin' } },
    { key: 'pride-madrid', slug: { pt: 'orgulho-madrid-mado', en: 'madrid-pride-mado', es: 'orgullo-madrid-mado', fr: 'marche-des-fiertes-madrid-mado', de: 'madrid-pride-mado' }, dest: 'madrid' },
    { key: 'pride-berlin', slug: { pt: 'csd-berlim-pride', en: 'berlin-pride-csd', es: 'orgullo-berlin-csd', fr: 'marche-des-fiertes-berlin-csd', de: 'csd-berlin' }, dest: 'berlin' },
    { key: 'pride-amsterdam', slug: { pt: 'pride-amesterdao', en: 'pride-amsterdam', es: 'orgullo-amsterdam', fr: 'pride-amsterdam', de: 'pride-amsterdam' }, dest: 'amsterdam' }
];
export const PRIDE_DESTS: Record<string, string | undefined> = Object.fromEntries(PRIDE_EVENTS.map((e) => [e.key, e.dest]));
export const isPrideEvent = (key: string) => PRIDE_EVENTS.some((e) => e.key === key);

export const GUIDES: { key: string; slug: Slugs }[] = [
    { key: 'compare', slug: { pt: 'como-comparar-seguros-de-viagem', en: 'how-to-compare-travel-insurance', es: 'como-comparar-seguros-de-viaje', fr: 'comment-comparer-assurances-voyage', de: 'reiseversicherung-vergleichen' } },
    { key: 'excess', slug: { pt: 'franquia-explicada', en: 'excess-explained', es: 'franquicia-explicada', fr: 'franchise-expliquee', de: 'selbstbeteiligung-erklaert' } },
    { key: 'safety', slug: { pt: 'seguranca-destinos-de-risco-lgbt', en: 'lgbt-travel-safety-risky-destinations', es: 'seguridad-destinos-de-riesgo-lgbt', fr: 'securite-destinations-a-risque-lgbt', de: 'sicherheit-riskante-reiseziele-lgbt' } },
    { key: 'visas', slug: { pt: 'vistos-e-regras-de-entrada', en: 'visas-and-entry-rules', es: 'visados-y-requisitos-de-entrada', fr: 'visas-et-conditions-d-entree', de: 'visa-und-einreisebestimmungen' } },
    { key: 'cancellation', slug: { pt: 'cancelamentos-e-atrasos', en: 'trip-cancellation-and-delays', es: 'cancelaciones-y-retrasos', fr: 'annulations-et-retards', de: 'stornierung-und-verspaetungen' } },
    { key: 'medical', slug: { pt: 'assistencia-medica-e-medicacao', en: 'medical-cover-and-medication', es: 'asistencia-medica-y-medicacion', fr: 'soins-medicaux-et-medicaments', de: 'medizinische-versorgung-und-medikamente' } },
    { key: 'baggage', slug: { pt: 'bagagem', en: 'baggage-cover', es: 'equipaje', fr: 'bagages', de: 'gepaeck' } },
    { key: 'couples', slug: { pt: 'casais-familia-escolhida-e-documentos', en: 'couples-chosen-family-and-documents', es: 'parejas-familia-elegida-y-documentos', fr: 'couples-famille-choisie-et-documents', de: 'paare-wahlfamilie-und-dokumente' } },
    { key: 'pride', slug: { pt: 'viagens-e-eventos-pride', en: 'pride-trips-and-events', es: 'viajes-y-eventos-pride', fr: 'voyages-et-evenements-pride', de: 'pride-reisen-und-events' } },
    { key: 'capitals', slug: { pt: 'capitais-lgbt-friendly', en: 'lgbt-friendly-capitals', es: 'capitales-lgbt-friendly', fr: 'capitales-lgbt-friendly', de: 'lgbt-freundliche-hauptstaedte' } },
    { key: 'schengen', slug: { pt: 'seguro-de-viagem-visto-schengen', en: 'schengen-visa-travel-insurance', es: 'seguro-de-viaje-visado-schengen', fr: 'assurance-voyage-visa-schengen', de: 'reiseversicherung-schengen-visum' } },
    { key: 'usa', slug: { pt: 'seguro-de-viagem-estados-unidos', en: 'travel-insurance-usa', es: 'seguro-de-viaje-estados-unidos', fr: 'assurance-voyage-etats-unis', de: 'reiseversicherung-usa' } },
    // Páginas de eventos Pride (ligadas a partir do guia `pride`, que é o hub).
    ...PRIDE_EVENTS.map((e) => ({ key: e.key, slug: e.slug }))
];

export const homePath = (l: Locale) => `/${l}`;
export const sectionPath = (l: Locale, s: SectionKey) => `/${l}/${SECTIONS[s][l]}`;
export const destPath = (l: Locale, key: string) => `${sectionPath(l, 'destinations')}/${DESTINATIONS.find((d) => d.key === key)!.slug[l]}`;
export const guidePath = (l: Locale, key: string) => `${sectionPath(l, 'guides')}/${GUIDES.find((g) => g.key === key)!.slug[l]}`;

export type PageRef = { lang: Locale; htmlLang: string; key: string; path: string };
/** Grupos de páginas equivalentes nas 5 línguas (para hreflang e para o seletor de língua). */
export function allPages(): PageRef[][] {
    const mk = (key: string, fn: (l: Locale) => string) => LOCALES.map((lang) => ({ lang, htmlLang: LOCALE_META[lang].htmlLang, key, path: fn(lang) }));
    return [
        mk('home', homePath),
        ...(Object.keys(SECTIONS) as SectionKey[]).map((s) => mk(s, (l) => sectionPath(l, s))),
        ...DESTINATIONS.map((d) => mk('dest:' + d.key, (l) => destPath(l, d.key))),
        ...GUIDES.map((g) => mk('guide:' + g.key, (l) => guidePath(l, g.key)))
    ];
}
export const alternatesFor = (key: string) => allPages().find((g) => g[0].key === key)!;
