import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import EssayFile from '@/components/sections/Writing/EssayFile';
import { essayPath, essays } from '@/components/sections/Writing/essays';
import { LANGS, SITE, isLocale, languageAlternates, localePath, locales } from '@/i18n/config';
import { getDict } from '@/i18n/dictionaries';

type Params = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap(locale => essays.map(({ slug }) => ({ locale, slug })));
}

async function load(params: Params['params']) {
  const { locale, slug } = await params;
  const essay = essays.find(e => e.slug === slug);
  if (!essay || !isLocale(locale)) notFound();
  return { locale, essay, text: essay.text[locale] };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, essay, text: { meta } } = await load(params);
  const path = essayPath(essay.slug);
  const headline = meta.subtitle ? `${meta.title} ${meta.subtitle}` : meta.title;
  return {
    title: `${headline} — Matt P. S.`,
    description: meta.description,
    alternates: { canonical: SITE + localePath(locale, path), languages: languageAlternates(path) },
    openGraph: {
      title: headline,
      description: meta.dek,
      url: SITE + localePath(locale, path),
      type: 'article',
      locale: LANGS[locale].og,
      publishedTime: essay.date,
      authors: ['Mateus Pereira da Silva'],
      images: [{ url: `${SITE}/og.png`, width: 1200, height: 630, type: 'image/png', alt: 'Matt P. S.' }],
    },
    twitter: { card: 'summary_large_image', title: headline, description: meta.dek, images: [`${SITE}/og.png`] },
  };
}

export default async function Article({ params }: Params) {
  const { locale, essay, text } = await load(params);
  const { meta, default: Body } = text;
  const dict = getDict(locale);
  const url = SITE + localePath(locale, essayPath(essay.slug));
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: meta.subtitle ? `${meta.title} ${meta.subtitle}` : meta.title,
    description: meta.dek,
    datePublished: essay.date,
    url,
    mainEntityOfPage: url,
    image: `${SITE}/og.png`,
    inLanguage: LANGS[locale].tag,
    author: { '@id': `${SITE}/#person`, '@type': 'Person', name: 'Mateus Pereira da Silva', url: `${SITE}/` },
    isPartOf: { '@id': `${SITE}/#website` },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header t={dict.nav} bookCall={dict.bookCall} locale={locale} home={localePath(locale)} path={essayPath(essay.slug)} />
      <EssayFile essay={essay} locale={locale} t={dict.essay} minutes={dict.writing.minutes}>
        <Body />
      </EssayFile>
    </>
  );
}
