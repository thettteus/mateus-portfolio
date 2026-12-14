import type { ReactNode } from 'react';
import type { Dict } from '@/i18n/dictionaries';

// Tools before the '|' are daily drivers; the rest were shipped with less often.
const GROUPS = {
  interface: ['TypeScript', 'React', 'Next.js', '|', 'Tailwind CSS', 'React Flow', 'Vite'],
  api: ['Go', 'Python', 'FastAPI', 'Node.js', '|', 'Flask', 'PHP', 'Bash'],
  ai: ['LangGraph', 'LangSmith', 'RAG', 'Agent orchestration', 'Tool calling', 'Model evaluation', 'Structured outputs', 'Context management', 'MCP', '|', 'Claude API', 'OpenAI API', 'Embeddings', 'Code agents', 'MLX'],
  data: ['PostgreSQL', 'Polars', 'Kafka', 'Redis', '|', 'MySQL', 'Prisma', 'Data pipelines'],
  tests: ['pytest', 'Playwright', 'Jest', 'go test', '|', 'Selenium'],
  observability: ['Prometheus', 'PromQL', 'Grafana', 'CloudWatch', '|', 'Node Exporter'],
  infrastructure: ['AWS', 'Terraform', 'Docker', 'CI/CD', '|', 'Kubernetes', 'Linux', 'Cloudflare'],
};
type Group = keyof typeof GROUPS;
type Kind = 'main' | 'key' | 'side';

// layout units; text widths are estimated from the mono font (11.5px labels, 11px notes)
const CHAR = 7.4, NODE_H = 26, GAP = 8, PAD = 14, HEAD = 36;
const noteWidth = (text: string) => [...text].reduce((w, c) => w + (/[　-鿿]/.test(c) ? 11 : 6.7), 0);

function draw(mode: 'wide' | 'tall', legend: Dict['stack']['legend'], id: string) {
  const out: ReactNode[] = [];
  let k = 0;
  const add = (node: ReactNode) => out.push(<g key={k++}>{node}</g>);

  const panel = (x: number, y: number, w: number, name: Group, kind: Kind) => {
    let cx = x + PAD, cy = y + HEAD + PAD, rows = 1, core = true;
    const nodes: [number, number, number, string, boolean][] = [];
    for (const tool of GROUPS[name]) {
      if (tool === '|') { core = false; continue; }
      const nw = Math.round(tool.length * CHAR + 20);
      if (cx + nw > x + w - PAD) { cx = x + PAD; cy += NODE_H + GAP; rows++; }
      nodes.push([cx, cy, nw, tool, core]);
      cx += nw + GAP;
    }
    const h = HEAD + PAD * 2 + rows * NODE_H + (rows - 1) * GAP;
    add(
      <g className={`sd-panel is-${kind}`}>
        <rect className="sd-box" x={x + 0.5} y={y + 0.5} width={w} height={h} rx="2" />
        <rect className="sd-head" x={x + 1} y={y + 1} width={w - 1} height={HEAD} />
        <path className="sd-rule" d={`M${x + 0.5} ${y + HEAD + 0.5} H${x + w + 0.5}`} />
        <text className="sd-title" x={x + 14} y={y + 23}><tspan className="sd-tilde">~/</tspan>{name}</text>
        {kind === 'key' && (
          <>
            <rect className="sd-seal" x={x + w - 26} y={y + 12.5} width="12" height="12" rx="1" />
            <path className="sd-seal-tick" d={`M${x + w - 23.2} ${y + 18.6} l2.2 2.2 l4.3 -4.6`} />
          </>
        )}
        {nodes.map(([nx, ny, nw, tool, isCore]) => (
          <g key={tool} className={isCore ? 'sd-tool is-core' : 'sd-tool'}>
            <rect x={nx + 0.5} y={ny + 0.5} width={nw} height={NODE_H} />
            <text x={nx + nw / 2} y={ny + 17.5} textAnchor="middle">{tool}</text>
          </g>
        ))}
      </g>,
    );
    return h;
  };
  const gate = (x: number, y: number) => add(<rect className="sd-gate" x={x - 6} y={y - 6} width="12" height="12" />);
  // one row on the wide diagram, one item per line on the tall one
  const key = (x: number, y: number, stacked = false) => {
    let cx = x;
    for (const [cls, label] of [['sd-key-core', legend.core], ['sd-key-also', legend.also], ['sd-gate', legend.gate]] as const) {
      add(
        <>
          <rect className={cls} x={cx + 0.5} y={y - 8.5} width="10" height="10" />
          <text className="kf-note" x={cx + 16} y={y}>{label}</text>
        </>,
      );
      if (stacked) y += 20;
      else cx = Math.round(cx + 16 + noteWidth(label) + 22);
    }
  };

  let width: number, height: number;
  if (mode === 'wide') {
    width = 1120;
    const top = 40, ay = top + 18.5;
    const cols: [number, number, Group, Kind][] = [[0, 190, 'interface', 'main'], [254, 236, 'api', 'main'], [554, 310, 'ai', 'key'], [928, 192, 'data', 'main']];
    const heights = cols.map(([x, w, name, kind]) => panel(x, top, w, name, kind));
    for (const [a, b, note] of [[190.5, 254, 'SDKs'], [490.5, 554, 'workers'], [864.5, 928, 'events']] as const) {
      add(<path className="sd-flow" d={`M${a} ${ay} H${b - 2}`} markerEnd={`url(#${id}-ah)`} />);
      gate((a + b) / 2, ay);
      add(<text className="kf-note" x={(a + b) / 2} y={ay + 23.5} textAnchor="middle">{note}</text>);
    }
    const services = Math.max(...heights.slice(1));
    add(<rect className="sd-bound" x="232.5" y={top - 24.5} width="904" height={services + 40} />);
    add(<text className="kf-note" x="1120" y={top - 30} textAnchor="end">microservices · event-driven · distributed systems</text>);
    const gy = top + services + 52;
    const side = Math.max(panel(0, gy, 548, 'tests', 'side'), panel(572, gy, 548, 'observability', 'side'));
    const iy = gy + side + 28;
    const base = panel(0, iy, width, 'infrastructure', 'side');
    key(0, iy + base + 30);
    height = iy + base + 40;
  } else {
    // about a phone's content width, so labels render near their 11.5px size
    width = 310;
    let y = 24;
    add(<text className="kf-note" x="0" y="10">microservices · event-driven</text>);
    const flow: [Group, Kind, string?][] = [['interface', 'main', 'SDKs'], ['api', 'main', 'workers'], ['ai', 'key', 'events'], ['data', 'main']];
    for (const [name, kind, note] of flow) {
      y += panel(0, y, width, name, kind);
      if (!note) continue;
      add(<path className="sd-flow" d={`M40.5 ${y} V${y + 40}`} markerEnd={`url(#${id}-ah)`} />);
      gate(40.5, y + 18);
      add(<text className="kf-note" x="56" y={y + 22}>{note}</text>);
      y += 44;
    }
    y += 36;
    for (const name of ['tests', 'observability', 'infrastructure'] as const) y += panel(0, y, width, name, 'side') + 16;
    key(0, y + 16, true);
    height = y + 70;
  }

  return (
    <svg className={`sd sd-${mode}`} viewBox={`-2 -2 ${width + 6} ${height + 4}`} aria-hidden="true">
      <defs>
        <marker id={`${id}-ah`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 1 L7 4 L0 7" className="sd-head-mark" />
        </marker>
      </defs>
      {out}
    </svg>
  );
}

export default function StackDiagram({ t }: { t: Dict['stack'] }) {
  return (
    <figure className="stk-diagram">
      {draw('wide', t.legend, 'sdw')}
      {draw('tall', t.legend, 'sdt')}
      <figcaption className="sr-only">
        {t.label}
        <ul>
          {(Object.keys(GROUPS) as Group[]).map(name => (
            <li key={name}>{name}: {GROUPS[name].filter(tool => tool !== '|').join(', ')}</li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
