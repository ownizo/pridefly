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

// Modo do comparador (data-intent do loader oficial). 'schengenArea' = seguros para o visto Schengen.
export type WidgetIntent = 'forTourism' | 'schengenArea';

export const widgetSrc = (l: Locale, intent: WidgetIntent = 'forTourism') =>
    `${HELLOSAFE_ORIGIN}${WIDGET[l].path}/travel-insurance/app?countryResidence=${WIDGET[l].residence}&intent=${intent}&ref=${HELLOSAFE_REF}` +
    `&utm_source=hellosafe-widget&utm_medium=affiliate&utm_campaign=widget-${intent}&embed=1&bg=transparent&contact=0`;

export const widgetCreditHref = (l: Locale) => `${HELLOSAFE_ORIGIN}${WIDGET[l].path}/travel-insurance`;

// Loader oficial da HelloSafe (atlas.hellosafe.com/widget.js), o mesmo código que o painel de parceiro gera.
// Em vez de um iframe fixo de 780 px, o loader:
//  - segue a altura real do funil (mensagem hellosafe:embed:height), sem scroll dentro do iframe nem resultados cortados;
//  - diz ao funil quanto do topo está tapado pelo cabeçalho fixo do site (hellosafe:embed:inset), para os pop-ups
//    de detalhe/checkout abrirem abaixo do cabeçalho e o botão de fechar ficar visível;
//  - só carrega o iframe (e o ref) quando o widget está visível, como pedem os termos da HelloSafe (art. 3).
export const HELLOSAFE_LOADER = 'https://atlas.hellosafe.com/widget.js';

export const widgetLoaderAttrs = (l: Locale, intent: WidgetIntent = 'forTourism') => ({
    'data-ref': HELLOSAFE_REF,
    'data-lang': l,
    'data-residence': WIDGET[l].residence,
    'data-intent': intent,
    'data-bg': 'transparent',
    'data-contact': 'off',
    // A linha de crédito já é escrita pelo próprio site, por baixo do widget.
    'data-credit': 'off'
});
