// Widget do comparador da HelloSafe (iframe), com o código do painel de parceiro da HelloSafe.
// Mesmo ref de afiliado em todas as línguas; muda só o caminho de língua da HelloSafe e o país de residência pré-preenchido.
// Caminhos confirmados: hellosafe.com/{pt,es,fr,de}/travel-insurance/app e hellosafe.com/travel-insurance/app (inglês, sem prefixo),
// tal como os constrói o widget.js oficial (atlas.hellosafe.com/widget.js).
import type { Locale } from './routes';

export const HELLOSAFE_ORIGIN = 'https://hellosafe.com';
export const HELLOSAFE_REF = '5uvvbc8h-2upmr66b';

const WIDGET: Record<Locale, { path: string; residence: string }> = {
    pt: { path: '/pt', residence: 'PT' },
    en: { path: '', residence: 'GB' },
    es: { path: '/es', residence: 'ES' },
    fr: { path: '/fr', residence: 'FR' },
    de: { path: '/de', residence: 'DE' }
};

export const widgetSrc = (l: Locale) =>
    `${HELLOSAFE_ORIGIN}${WIDGET[l].path}/travel-insurance/app?countryResidence=${WIDGET[l].residence}&intent=forTourism&ref=${HELLOSAFE_REF}` +
    `&utm_source=hellosafe-widget&utm_medium=affiliate&utm_campaign=widget-forTourism&embed=1&bg=transparent&contact=0`;

export const widgetCreditHref = (l: Locale) => `${HELLOSAFE_ORIGIN}${WIDGET[l].path}/travel-insurance`;
