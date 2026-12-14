import Image from 'next/image';
import type { ReactNode } from 'react';
import WorkCases, { type WorkCase } from './WorkCases';
import { LANGS, type Locale } from '@/i18n/config';
import { fill, type Dict } from '@/i18n/dictionaries';

// a browser window around the media; the whole window opens the project
const browser = (url: string, children: ReactNode) => (
  <a className="wk-window" href={url} target="_blank" rel="noopener noreferrer">
    <span className="wk-window-bar" aria-hidden="true">
      <i /><i /><i />
      <span className="wk-window-url">{url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
    </span>
    {children}
  </a>
);

const shot = (src: string, alt: string, width: number, height: number) => (
  <Image src={src} alt={alt} width={width} height={height} unoptimized />
);

// mono label shrinks to fit its box (12.5px base; CJK glyphs are a full em wide)
const fitLabel = (label: string, box: number) => {
  const em = [...label].reduce((w, c) => w + (/[\u3000-\u9fff]/.test(c) ? 1 : 0.6), 0);
  return { fontSize: `${Math.min(12.5, (box - 14) / em).toFixed(2)}px` };
};

const kafkaDiagram = (t: Dict['work']['kafka']) => (
  <>
    {kafkaWide(t)}
    {kafkaTall(t)}
  </>
);

// phones get the same flow stacked top to bottom
const kafkaTall = (t: Dict['work']['kafka']) => (
  <svg className="kf kf-tall" viewBox="0 0 340 532" role="img" aria-label={t.label}>
    <defs>
      <marker id="kf-ah-t" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L7 4 L0 7" className="kf-head" /></marker>
      <marker id="kf-ah-key-t" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L7 4 L0 7" className="kf-head-key" /></marker>
    </defs>

    <rect className="kf-panel" x="10.5" y="10.5" width="320" height="165" rx="2" />
    <path className="kf-line" d="M10.5 40.5 H330.5" />
    <text className="kf-file" x="24" y="30"><tspan className="kf-dim">~/</tspan>orders-service/main.go</text>
    <g className="kf-code">
      <text x="24" y="64"><tspan className="kf-dim">1</tspan>  p, _ := kafka.NewProducer(cfg)</text>
      <text x="24" y="84"><tspan className="kf-dim">2</tspan>  p.Produce(ctx, &quot;orders&quot;, msg)</text>
      <text x="24" y="104"><tspan className="kf-dim">3</tspan></text>
      <text x="24" y="124"><tspan className="kf-dim">4</tspan>  c, _ := kafka.NewConsumer(cfg)</text>
      <text x="24" y="144"><tspan className="kf-dim">5</tspan>  c.Consume(ctx, handle)</text>
      <text x="24" y="164"><tspan className="kf-dim">✓  {t.delivered}</tspan></text>
    </g>

    <path className="kf-line" d="M105.5 175.5 V205" />
    <rect className="kf-node" x="35.5" y="205.5" width="140" height="30" />
    <text className="kf-name" x="105" y="225" textAnchor="middle">go-kafka-sdk</text>

    <text className="kf-note" x="253" y="196" textAnchor="middle">{t.override}</text>
    <rect className="kf-key" x="190.5" y="205.5" width="126" height="30" />
    <text className="kf-key-name" x="253.5" y="225" textAnchor="middle" style={fitLabel(t.config, 126)}>{t.config}</text>
    <path className="kf-key-line" d="M190 220.5 H180" markerEnd="url(#kf-ah-key-t)" />

    <path className="kf-line" d="M105.5 235.5 V305" />
    <rect className="kf-ok" x="99.5" y="256.5" width="12" height="12" rx="1" />
    <path className="kf-tick" d="M102.3 262.6 l2.2 2.2 l4.3 -4.6" />
    <path className="kf-dots" d="M116 262.5 H130" />
    <text className="kf-note" x="136" y="266">{t.retries}</text>

    <rect className="kf-node" x="35.5" y="305.5" width="140" height="30" />
    <text className="kf-name" x="105" y="325" textAnchor="middle">Kafka cluster</text>

    <path className="kf-line" d="M47.5 335.5 V490.5" />
    {[370.5, 410.5, 450.5].map((y, i) => (
      <g key={y}>
        <path className="kf-line" d={`M47.5 ${y} H80`} markerEnd="url(#kf-ah-t)" />
        <rect className="kf-node kf-soft" x="84.5" y={y - 13} width="92" height="26" />
        <text className="kf-name kf-small" x="130.5" y={y + 4} textAnchor="middle">broker {i + 1}</text>
      </g>
    ))}

    <path className="kf-line" d="M47.5 490.5 H322.5 V180" markerEnd="url(#kf-ah-t)" />
    <rect className="kf-ok" x="194" y="484.5" width="12" height="12" rx="1" />
    <path className="kf-tick" d="M196.8 490.6 l2.2 2.2 l4.3 -4.6" />
    <path className="kf-dots" d="M200 499 V508" />
    <text className="kf-note" x="200" y="522" textAnchor="middle">{t.acked}</text>
  </svg>
);

const kafkaWide = (t: Dict['work']['kafka']) => (
  <svg className="kf kf-wide" viewBox="0 0 740 350" role="img" aria-label={t.label}>
    <defs>
      <marker id="kf-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L7 4 L0 7" className="kf-head" /></marker>
      <marker id="kf-ah-key" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L7 4 L0 7" className="kf-head-key" /></marker>
    </defs>

    <rect className="kf-panel" x="16.5" y="24.5" width="280" height="220" rx="2" />
    <path className="kf-line" d="M16.5 60.5 H296.5" />
    <text className="kf-file" x="32" y="47"><tspan className="kf-dim">~/</tspan>orders-service/main.go</text>
    <g className="kf-code">
      <text x="32" y="90"><tspan className="kf-dim">1</tspan>  p, _ := kafka.NewProducer(cfg)</text>
      <text x="32" y="112"><tspan className="kf-dim">2</tspan>  p.Produce(ctx, &quot;orders&quot;, msg)</text>
      <text x="32" y="134"><tspan className="kf-dim">3</tspan></text>
      <text x="32" y="156"><tspan className="kf-dim">4</tspan>  c, _ := kafka.NewConsumer(cfg)</text>
      <text x="32" y="178"><tspan className="kf-dim">5</tspan>  c.Consume(ctx, handle)</text>
      <text x="32" y="222"><tspan className="kf-dim">✓</tspan>  <tspan className="kf-dim">{t.delivered}</tspan></text>
    </g>

    <path className="kf-line" d="M296.5 43.5 H336" />
    <rect className="kf-node" x="336.5" y="28.5" width="140" height="30" />
    <text className="kf-name" x="406" y="48" textAnchor="middle">go-kafka-sdk</text>
    <path className="kf-line" d="M476.5 43.5 H600" />
    <rect className="kf-ok" x="500" y="37.5" width="12" height="12" rx="1" />
    <path className="kf-tick" d="M502.8 43.6 l2.2 2.2 l4.3 -4.6" />
    <path className="kf-dots" d="M506 52 V72" />
    <text className="kf-note" x="506" y="86" textAnchor="middle">{t.retries}</text>
    <rect className="kf-node" x="600.5" y="28.5" width="123" height="30" />
    <text className="kf-name" x="662" y="48" textAnchor="middle">Kafka cluster</text>

    <path className="kf-line" d="M612.5 58.5 V300.5" />
    {[128.5, 178.5, 228.5].map((y, i) => (
      <g key={y}>
        <path className="kf-line" d={`M612.5 ${y} H636`} markerEnd="url(#kf-ah)" />
        <rect className="kf-node kf-soft" x="640.5" y={y - 14} width="83" height="28" />
        <text className="kf-name kf-small" x="682" y={y + 4.5} textAnchor="middle">broker {i + 1}</text>
      </g>
    ))}

    <path className="kf-key-line" d="M406.5 170 V62" markerEnd="url(#kf-ah-key)" />
    <rect className="kf-key" x="336.5" y="170.5" width="140" height="30" />
    <text className="kf-key-name" x="406" y="190" textAnchor="middle" style={fitLabel(t.config, 140)}>{t.config}</text>
    <text className="kf-note" x="416" y="118">{t.override}</text>

    <path className="kf-line" d="M612.5 300.5 H156.5 V250" markerEnd="url(#kf-ah)" />
    <rect className="kf-ok" x="400" y="294.5" width="12" height="12" rx="1" />
    <path className="kf-tick" d="M402.8 300.6 l2.2 2.2 l4.3 -4.6" />
    <path className="kf-dots" d="M406 309 V322" />
    <text className="kf-note" x="406" y="336" textAnchor="middle">{t.acked}</text>
  </svg>
);

type Static = Omit<WorkCase, 'role' | 'status' | 'lead' | 'contribution' | 'links' | 'media'> & {
  repo?: string;
  hrefs: string[];
  shot?: [src: string, width: number, height: number];
};

const WEE = 'https://github.com/thettteus/workflow-execution-engine';

const projects: Static[] = [
  {
    id: 'yesward',
    name: 'Yesward',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    hrefs: ['https://yesward.vercel.app/en'],
    shot: ['/assets/projects/yesward.avif', 1905, 914],
  },
  {
    id: 'wee',
    name: 'Workflow Execution Engine',
    shortName: 'WEE',
    stack: ['Go', 'TypeScript', 'React', 'JSON Schema'],
    repo: 'thettteus/workflow-execution-engine',
    hrefs: [
      WEE,
      `${WEE}/blob/main/examples/pr-review/proof/README.md`,
      `${WEE}/blob/main/docs/CASE-STUDY.md`,
      `${WEE}/blob/main/docs/ARCHITECTURE.md`,
      `${WEE}/tree/main/docs/adr`,
    ],
    shot: ['/assets/projects/wee.avif', 3004, 1492],
  },
  {
    id: 'pat',
    name: 'Plan Patagonia',
    mobileName: 'Patagonia',
    stack: ['Next.js', 'Prisma', 'Postgres', 'MapLibre'],
    hrefs: ['https://planpatagonia.com/'],
    shot: ['/assets/projects/plan_patagonia.avif', 2990, 1498],
  },
  {
    id: 'kafka',
    name: 'go-kafka-sdk',
    mobileName: 'Kafka SDK',
    stack: ['Go', 'Apache Kafka', 'librdkafka'],
    repo: 'thettteus/go-kafka-sdk',
    hrefs: ['https://github.com/thettteus/go-kafka-sdk'],
  },
];

async function lastPush(repo: string): Promise<Date | undefined> {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : undefined,
      next: { revalidate: 3600 },
    });
    if (!res.ok) return undefined;
    const { pushed_at } = await res.json();
    return pushed_at ? new Date(pushed_at) : undefined;
  } catch {
    return undefined;
  }
}

export default async function Projects({ t, locale }: { t: Dict['work']; locale: Locale }) {
  const thisYear = new Date().getFullYear();
  const cases: WorkCase[] = await Promise.all(projects.map(async ({ repo, hrefs, shot: image, ...project }) => {
    const copy: Dict['work']['projects'][keyof Dict['work']['projects']] = t.projects[project.id as keyof typeof t.projects];
    const pushed = repo ? await lastPush(repo) : undefined;
    const updated = pushed && fill(t.updated, {
      date: pushed.toLocaleDateString(LANGS[locale].tag, {
        month: 'short',
        day: 'numeric',
        ...(pushed.getFullYear() === thisYear ? {} : { year: 'numeric' }),
      }),
    });
    return {
      ...project,
      role: copy.role,
      status: ('status' in copy ? copy.status : undefined) ?? updated ?? t.openSource,
      lead: copy.lead,
      contribution: copy.contribution,
      links: hrefs.map((href, i) => ({ label: copy.links[i], href })) as WorkCase['links'],
      media: browser(hrefs[0], image && 'alt' in copy
        ? shot(image[0], copy.alt, image[1], image[2])
        : kafkaDiagram(t.kafka)),
    };
  }));

  return (
    <section className="projects" id="projects" aria-labelledby="work-title">
      <div className="container">
        <WorkCases cases={cases} t={t} />
      </div>
    </section>
  );
}
