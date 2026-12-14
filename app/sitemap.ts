import type { MetadataRoute } from 'next';
import { essayPath, essays } from '@/components/sections/Writing/essays';
import { SITE, languageAlternates, localePath, locales } from '@/i18n/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const home = locales.map(locale => ({
    url: SITE + localePath(locale),
    changeFrequency: 'monthly' as const,
    priority: 1,
    alternates: { languages: languageAlternates() },
  }));
  const writing = essays.flatMap(essay => locales.map(locale => ({
    url: SITE + localePath(locale, essayPath(essay.slug)),
    lastModified: essay.date,
    changeFrequency: 'yearly' as const,
    priority: 0.7,
    alternates: { languages: languageAlternates(essayPath(essay.slug)) },
  })));
  return [...home, ...writing];
}
