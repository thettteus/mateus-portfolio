import type { ReactElement } from 'react';

export type EssayMeta = {
  title: string;
  subtitle?: string;
  /** one line under the title, also used for social cards */
  dek: string;
  /** opening lines shown on the home page card */
  lede: string;
  /** search description */
  description: string;
};

export type EssayText = { meta: EssayMeta; default: () => ReactElement };
