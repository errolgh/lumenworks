// English and Spanish live side by side: L('English', 'Español').
// When you change one, change the other. Spanish pages are at /es/...
export type Lang = 'en' | 'es';
export const tr = (lang: Lang) => <T,>(en: T, es: T): T => (lang === 'es' ? es : en);
// Address of a page in the given language. path is the English address, e.g. '/careers/'.
export const to = (lang: Lang, path: string) => (lang === 'es' ? '/es' + path : path);
