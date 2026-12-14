import CodeTabs from './CodeTabs';
import { highlight, type Lang } from './highlight';

export type Snippet = Partial<Record<Lang, { name: string; code: string }>>;

const TITLES: Record<Lang, string> = { go: 'Go', py: 'Python', ts: 'TypeScript', txt: 'Text' };
const ORDER: Lang[] = ['go', 'py', 'ts', 'txt'];

// IDE-style block: one file tab per language
export default function Code({ snippet, label = 'Language' }: { snippet: Snippet; label?: string }) {
  const langs = ORDER.filter(l => snippet[l]);
  const panels = langs.map(l => (
    <pre key={l} tabIndex={0} className={`ide-code is-${l}`}><code>{highlight(snippet[l]!.code, l)}</code></pre>
  ));
  const tabs = langs.map(l => ({ lang: l, name: snippet[l]!.name, title: TITLES[l] }));
  return <CodeTabs tabs={tabs} panels={panels} label={label} />;
}
