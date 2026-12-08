import type { Content } from './types';
import type { Locale } from '../routes';
import { destPath, guidePath, sectionPath, SECTIONS, type SectionKey } from '../routes';
import en from './en';
import pt from './pt';
import es from './es';
import fr from './fr';
import de from './de';

export const CONTENT: Record<Locale, Content> = { pt, en, es, fr, de };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** Texto com ligações internas [texto](guide:chave) / [texto](dest:chave) / [texto](page:secção), externas [texto](https://…) / [texto](mailto:…) e **negrito**. */
export function rich(text: string, lang: Locale): string {
    return esc(text)
        .replace(/\[([^\]]+)\]\((guide|dest):([a-z-]+)\)/g, (_m, t, kind, key) => `<a href="${kind === 'guide' ? guidePath(lang, key) : destPath(lang, key)}">${t}</a>`)
        .replace(/\[([^\]]+)\]\(page:([a-z]+)\)/g, (_m, t, key) => (key in SECTIONS ? `<a href="${sectionPath(lang, key as SectionKey)}">${t}</a>` : t))
        .replace(/\[([^\]]+)\]\(mailto:([^)\s]+)\)/g, (_m, t, addr) => `<a href="mailto:${addr}">${t}</a>`)
        .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, (_m, t, url) => `<a href="${url}" target="_blank" rel="noopener">${t}</a>`)
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}
export const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');
