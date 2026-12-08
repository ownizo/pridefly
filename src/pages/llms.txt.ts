import { CONTENT, plain } from '../content';
import { LOCALES, LOCALE_META, DESTINATIONS, GUIDES, SITE, destPath, guidePath, sectionPath } from '../routes';

export function GET() {
    const lines = [
        '# PrideFly',
        '',
        '> PrideFly (pridefly.com) is a marketing and advertising platform about travel insurance for LGBTQ+ travellers, run by Ownizo, Unipessoal Lda. (Portugal). It does not sell insurance, is not an insurer or insurance intermediary and is not responsible for the products shown. The comparator on the site is an embedded widget of HelloSafe (HELLO SAFE SAS, ORIAS no. 21008038), the insurance intermediary, which provides the offers, prices and purchase. Guides always tell readers to check the excess (deductible).',
        ''
    ];
    for (const l of LOCALES) {
        const c = CONTENT[l];
        lines.push(`## ${LOCALE_META[l].label}`, '', `- [${c.home.h1}](${SITE}/${l}): ${c.home.description}`);
        for (const g of GUIDES) lines.push(`- [${c.guides[g.key].title}](${SITE}${guidePath(l, g.key)}): ${plain(c.guides[g.key].description)}`);
        for (const d of DESTINATIONS) lines.push(`- [${c.destinations[d.key].name}](${SITE}${destPath(l, d.key)}): ${c.destinations[d.key].summary}`);
        lines.push(`- [${c.compare.h1}](${SITE}${sectionPath(l, 'compare')}): ${c.compare.description}`, `- [${c.legal.title}](${SITE}${sectionPath(l, 'legal')})`, `- [${c.terms.title}](${SITE}${sectionPath(l, 'terms')})`, `- [${c.privacy.title}](${SITE}${sectionPath(l, 'privacy')})`, '');
    }
    return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
