import '@/styles/main.scss';
import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import DrawLines from '@/components/ui/DrawLines';
import { EMAIL, GITHUB, LINKEDIN } from '@/components/sections/Contact/links';
import { LANGS, SITE, isLocale, locales } from '@/i18n/config';
import { getDict } from '@/i18n/dictionaries';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f9f6' },
    { media: '(prefers-color-scheme: dark)', color: '#101110' },
  ],
};

export const dynamicParams = false;
export const generateStaticParams = () => locales.map(locale => ({ locale }));

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  authors: [{ name: 'Mateus Pereira da Silva', url: SITE }],
  creator: 'Mateus Pereira da Silva',
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png', media: '(prefers-color-scheme: light)' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-16x16.png', sizes: '16x16', type: 'image/png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon-dark-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: dark)' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
};

const THEME_SCRIPT = `(function(){try{var s=localStorage.getItem('theme');var t=s||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);var c=t==='dark'?'#101110':'#f8f9f6';var m=document.querySelectorAll('meta[name="theme-color"]');for(var i=0;i<m.length;i++){m[i].setAttribute('content',c);}}catch(e){}})();`;

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: `${SITE}/`,
        name: 'Matt P. S.',
        inLanguage: locales.map(l => LANGS[l].tag),
        publisher: { '@id': `${SITE}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${SITE}/#person`,
        name: 'Mateus Pereira da Silva',
        alternateName: 'Matt P. S.',
        jobTitle: 'Product Engineer',
        description: t.meta.description,
        url: `${SITE}/`,
        image: `${SITE}/assets/me/profile_pic.avif`,
        email: `mailto:${EMAIL}`,
        homeLocation: {
          '@type': 'Place',
          name: 'Vancouver, BC, Canada',
          address: { '@type': 'PostalAddress', addressLocality: 'Vancouver', addressRegion: 'BC', addressCountry: 'CA' },
        },
        knowsLanguage: ['en', 'es', 'pt'],
        knowsAbout: [
          'Product engineering', 'Full-stack development', 'Software architecture', 'Distributed systems',
          'Data engineering', 'LLM applications', 'AI agents', 'RAG', 'Model Context Protocol',
          'TypeScript', 'Next.js', 'React', 'Node.js', 'Go', 'Python', 'PostgreSQL', 'Kafka', 'AWS',
        ],
        sameAs: [LINKEDIN, GITHUB],
      },
    ],
  };

  return (
    <html lang={LANGS[locale].tag} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        {children}
        <DrawLines />
      </body>
    </html>
  );
}
