import type { Content } from './types';
import type { Locale } from '../routes';
import { destPath, guidePath } from '../routes';
import en from './en';
import pt from './pt';
import es from './es';
import fr from './fr';
import de from './de';

export const CONTENT: Record<Locale, Content> = { pt, en, es, fr, de };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** Texto com ligações internas [texto](guide:chave) / [texto](dest:chave) e **negrito**. */
export function rich(text: string, lang: Locale): string {
    return esc(text)
        .replace(/\[([^\]]+)\]\((guide|dest):([a-z-]+)\)/g, (_m, t, kind, key) => `<a href="${kind === 'guide' ? guidePath(lang, key) : destPath(lang, key)}">${t}</a>`)
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}
export const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');
