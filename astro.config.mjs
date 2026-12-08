import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { allPages, SITE } from './src/routes.ts';

// hreflang no sitemap: cada URL lista as versões nas outras línguas (x-default = página de escolha de língua na raiz)
const alternates = new Map();
for (const group of allPages()) {
    const links = group.map((p) => ({ lang: p.htmlLang, url: SITE + p.path }));
    for (const l of links) alternates.set(l.url, [...links, { lang: 'x-default', url: SITE + (group[0].key === 'home' ? '/' : group.find((p) => p.lang === 'en').path) }]);
}

export default defineConfig({
    site: SITE,
    trailingSlash: 'never',
    build: { format: 'file' },
    integrations: [
        sitemap({
            filter: (page) => !page.includes('/404'),
            serialize(item) {
                const url = item.url.replace(/\/$/, '') || item.url;
                const links = alternates.get(url);
                return { ...item, url, ...(links ? { links } : {}) };
            }
        })
    ]
});
