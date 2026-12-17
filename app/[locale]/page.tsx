import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { Header } from '@/components/layout/Header';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { Leverage } from '@/components/sections/Leverage';
import { Depth } from '@/components/sections/Depth';
import TechStack from '@/components/sections/Depth/TechStack';
import { Writing } from '@/components/sections/Writing';
import { Personal } from '@/components/sections/Personal';
import { Contact } from '@/components/sections/Contact';
import { LANGS, SITE, languageAlternates, localePath, locales, type Locale } from '@/i18n/config';
import { getDict } from '@/i18n/dictionaries';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { meta } = getDict(locale);
  const url = SITE + localePath(locale);
  const image = { url: `${SITE}/og.png`, width: 1200, height: 630, type: 'image/png', alt: meta.ogAlt };
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: url, languages: languageAlternates() },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      siteName: 'Matt P. S.',
      images: [image],
      locale: LANGS[locale].og,
      alternateLocale: locales.filter(l => l !== locale).map(l => LANGS[l].og),
      type: 'profile',
    },
    twitter: { card: 'summary_large_image', title: meta.title, description: meta.description, images: [image.url] },
  };
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  const t = getDict(locale);
  const profilePage = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: SITE + localePath(locale),
    name: t.meta.title,
    description: t.meta.description,
    inLanguage: LANGS[locale].tag,
    isPartOf: { '@id': `${SITE}/#website` },
    mainEntity: { '@id': `${SITE}/#person` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePage) }} />
      <Analytics />
      <ScrollReveal />
      <Header t={t.nav} bookCall={t.bookCall} locale={locale} />
      <main>
        <Hero t={t.hero} bookCall={t.bookCall} />
        <Projects t={t.work} locale={locale} />
        <Depth t={t.depth} />
        <TechStack t={t.stack} />
        <Leverage t={t.leverage} />
        <Writing t={t.writing} locale={locale} />
        <Personal t={t.personal} locale={locale} />
        <Contact t={t.contact} />
      </main>
    </>
  );
}
