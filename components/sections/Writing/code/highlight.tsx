import type { ReactNode } from 'react';

export type Lang = 'go' | 'py' | 'ts' | 'txt';

const words = (s: string) => new Set(s.split(' '));
const KEYWORDS: Record<Lang, Set<string>> = {
  go: words('break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var'),
  py: words('and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'),
  ts: words('as async await break case catch class const continue default do else enum export extends finally for from function if import in instanceof interface let new of return switch throw try type typeof var void while yield'),
  txt: new Set(),
};
const CONSTANTS = words('true false nil None True False null undefined');
const BUILTIN_TYPES = words('string number boolean bigint unknown never any int int64 float64 bool error byte rune str dict list set float');
const INDENT: Record<Lang, string> = { go: '\t', py: '    ', ts: '  ', txt: '  ' };

// one pass per line keeps multi-line state out; the essay snippets have no block comments or multi-line strings
const TOKEN = /(\/\/.*|#.*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(\b\d[\d_.]*\b)|([A-Za-z_]\w*)|(\s+|.)/g;

type Tok = { c?: string; v: string };

function tokenize(line: string, lang: Lang, depth: { n: number }): Tok[] {
  if (lang === 'txt') return [{ v: line }];
  const out: Tok[] = [];
  for (const m of line.matchAll(TOKEN)) {
    const [v, comment, str, num, id] = m;
    const rest = line.slice(m.index! + v.length);
    if (comment && (comment.startsWith('#') ? lang === 'py' : lang !== 'py')) out.push({ c: 'com', v });
    else if (comment) out.push(...tokenize(comment, 'txt', depth)); // '#' in Go/TS or '//' in Python is not a comment
    else if (str) out.push({ c: 'str', v });
    else if (num) out.push({ c: 'num', v });
    else if (id) {
      let prev: Tok | undefined;
      for (let k = out.length - 1; k >= 0 && !prev; k--) if (out[k].v.trim()) prev = out[k];
      let c: string | undefined;
      if (KEYWORDS[lang].has(id)) c = 'kw';
      else if (CONSTANTS.has(id)) c = 'con';
      else if (/^\s*\(/.test(rest)) c = 'fn';
      else if (lang === 'py' ? depth.n > 0 && /^\s*=(?!=)/.test(rest) : /^\s*:(?!=)/.test(rest) && prev?.v !== '?' && prev?.c !== 'kw') c = 'attr';
      else if (prev?.v === '.' && !/^\s*\{/.test(rest)) c = 'prop';
      else if (BUILTIN_TYPES.has(id) || /^[A-Z]/.test(id)) c = lang === 'py' && /^[A-Z_\d]+$/.test(id) ? 'con' : 'ty';
      out.push({ c, v });
    } else {
      if ('([{'.includes(v)) depth.n++;
      if (')]}'.includes(v)) depth.n--;
      out.push({ c: /^[=+\-*/<>!&|:]$/.test(v) ? 'op' : undefined, v });
    }
  }
  return out;
}

// leading indentation becomes guide spans, the rest coloured tokens
export function highlight(code: string, lang: Lang): ReactNode {
  const depth = { n: 0 };
  const unit = INDENT[lang];
  return code.split('\n').map((line, i) => {
    let level = 0;
    while (line.startsWith(unit.repeat(level + 1))) level++;
    const body = line.slice(unit.length * level);
    return (
      <span className="ide-line" key={i}>
        {Array.from({ length: level }, (_, k) => <span className="ide-guide" key={k}>{unit}</span>)}
        {tokenize(body, lang, depth).map((t, k) => (t.c ? <span className={`tk-${t.c}`} key={k}>{t.v}</span> : t.v))}
        {'\n'}
      </span>
    );
  });
}
