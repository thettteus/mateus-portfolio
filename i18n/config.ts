export const locales = ['en', 'pt', 'es', 'fr', 'de', 'zh'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const SITE = 'https://mattbuilds.io';

export const LANGS: Record<Locale, { name: string; tag: string; og: string }> = {
  en: { name: 'English', tag: 'en', og: 'en_US' },
  pt: { name: 'Português', tag: 'pt-BR', og: 'pt_BR' },
  es: { name: 'Español', tag: 'es', og: 'es_ES' },
  fr: { name: 'Français', tag: 'fr', og: 'fr_FR' },
  de: { name: 'Deutsch', tag: 'de', og: 'de_DE' },
  zh: { name: '中文', tag: 'zh-Hans', og: 'zh_CN' },
};

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** The path of a page in a locale; English lives at the root. */
export const localePath = (locale: Locale, path = '/') =>
  locale === defaultLocale ? path : `/${locale}${path === '/' ? '' : path}`;

/** hreflang map for a page that exists in every locale. */
export const languageAlternates = (path = '/') => ({
  ...Object.fromEntries(locales.map(l => [LANGS[l].tag, SITE + localePath(l, path)])),
  'x-default': SITE + path,
});
