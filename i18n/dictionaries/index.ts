import type { Locale } from '../config';
import en, { type Dict } from './en';
import pt from './pt';
import es from './es';
import fr from './fr';
import de from './de';
import zh from './zh';

const dictionaries: Record<Locale, Dict> = { en, pt, es, fr, de, zh };

export const getDict = (locale: Locale) => dictionaries[locale];
export type { Dict };

/** Fills {name} placeholders. */
export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''));
