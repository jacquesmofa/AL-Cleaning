/**
 * Two languages, one address scheme: English pages live at /about, French at /fr/about.
 * Every text in src/content is either a plain string or { en, fr }.
 */
import { useLocation } from 'react-router-dom';

export type Lang = 'en' | 'fr';
export type Text = string | { en: string; fr: string };

export const langOf = (pathname: string): Lang => (pathname === '/fr' || pathname.startsWith('/fr/') ? 'fr' : 'en');

/** The same page in English (no prefix): /fr/about -> /about. */
export const basePath = (pathname: string): string => {
  const p = pathname.replace(/\/+$/, '') || '/';
  if (p === '/fr') return '/';
  return p.startsWith('/fr/') ? p.slice(3) : p;
};

export const localize = (path: string, lang: Lang): string => (lang === 'fr' ? (path === '/' ? '/fr' : `/fr${path}`) : path);

export const pick = (v: Text | undefined, lang: Lang): string => (v == null ? '' : typeof v === 'string' ? v : v[lang] || v.en);

export function useLang() {
  const { pathname } = useLocation();
  const lang = langOf(pathname);
  const other: Lang = lang === 'en' ? 'fr' : 'en';
  return {
    lang,
    other,
    /** Text in the current language. */
    t: (v: Text | undefined) => pick(v, lang),
    /** Text in the other language (used for the bilingual echo). */
    o: (v: Text | undefined) => pick(v, other),
    /** Link to a page in the current language. */
    to: (path: string) => localize(path, lang),
    /** This page in the other language. */
    switchHref: localize(basePath(pathname), other),
    base: basePath(pathname),
  };
}
