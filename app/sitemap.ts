import type { MetadataRoute } from 'next';
import { essays } from '@/components/sections/Writing/essays';
import { SITE, languageAlternates, localePath, locales } from '@/i18n/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const home = locales.map(locale => ({
    url: SITE + localePath(locale),
    changeFrequency: 'monthly' as const,
    priority: 1,
    alternates: { languages: languageAlternates() },
  }));
  const writing = essays.map(essay => ({
    url: `${SITE}/writing/${essay.slug}`,
    lastModified: essay.date,
    changeFrequency: 'yearly' as const,
    priority: 0.7,
  }));
  return [...home, ...writing];
}
