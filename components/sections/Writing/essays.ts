import type { Locale } from '@/i18n/config';
import type { EssayMeta, EssayText } from '@/content/essays/types';
import * as stopEn from '@/content/essays/stop-using-the-best-model-for-everything/en';
import * as stopPt from '@/content/essays/stop-using-the-best-model-for-everything/pt';
import * as stopEs from '@/content/essays/stop-using-the-best-model-for-everything/es';
import * as stopFr from '@/content/essays/stop-using-the-best-model-for-everything/fr';
import * as stopDe from '@/content/essays/stop-using-the-best-model-for-everything/de';
import * as stopZh from '@/content/essays/stop-using-the-best-model-for-everything/zh';

export type Essay = { slug: string; date: string; minutes: number; text: Record<Locale, EssayText> };

// newest first
export const essays: Essay[] = [
  {
    slug: 'stop-using-the-best-model-for-everything',
    date: '2026-08-12',
    minutes: 8,
    text: { en: stopEn, pt: stopPt, es: stopEs, fr: stopFr, de: stopDe, zh: stopZh },
  },
];

export const essayPath = (slug: string) => `/writing/${slug}`;

/** title for cards and link text: "Title: subtitle" headlines show only the title */
export const shortTitle = ({ title, subtitle }: EssayMeta) =>
  /[:：]$/.test(title) || !subtitle ? title.replace(/[:：]$/, '') : `${title} ${subtitle}`;
