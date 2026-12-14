const en = {
  meta: {
    title: 'Matt P. S. — Product, Full-stack & AI Engineer',
    description:
      'Matt P. S. is a product, full-stack and AI engineer in Vancouver who ships end to end. Explore Yesward, Plan Patagonia and open-source work.',
    ogAlt: 'Matt P. S. — Product, Full-stack & AI Engineer. From ambiguity to production.',
  },

  nav: {
    sections: 'Page sections',
    links: {
      projects: 'Work',
      depth: 'Expertise',
      toolkit: 'Stack',
      leverage: 'Leverage',
      writing: 'Essays',
      contact: 'Contact',
    },
    menu: 'Menu',
    close: 'Close',
    toDark: 'Switch to dark theme',
    toLight: 'Switch to light theme',
    language: 'Language',
  },

  bookCall: 'Book a call',

  hero: {
    title: ['From ambiguity', 'to production.'],
    // scales the headline so its longest line fits the column like the English one
    titleFit: 1,
    dek: 'Product, full-stack and AI engineer who ships end to end.',
    ask: 'Ask me anything',
    askSubject: 'Hello Matt',
    portraitAlt: 'Portrait of Matt P. S.',
    verified: 'Verified',
    role: ['Product engineer', 'Software, AI and data'],
    location: 'Vancouver, BC',
    bio: 'Works directly with CEOs of tech companies, taking products from the first brief to production.',
    areasLabel: 'What I work on',
    areas: {
      product: { title: 'Product', sub: 'Strategy, execution, impact' },
      engineering: { title: 'Engineering', sub: 'Full-stack, distributed systems' },
      data: { title: 'Data', sub: 'Pipelines, analytics, scale' },
      ai: { title: 'AI', sub: 'LLM apps, agents, RAG' },
    },
  },

  work: {
    title: 'Selected work.',
    previous: 'Previous project',
    next: 'Next project',
    pause: 'Pause automatic rotation',
    play: 'Play automatic rotation',
    choose: 'Choose a project',
    role: 'Role',
    status: 'Status',
    built: 'What I built',
    stack: 'Stack',
    openSource: 'Open source',
    updated: 'Updated {date}',
    projects: {
      yesward: {
        role: 'Product engineer',
        status: 'Current work',
        lead: 'Yesward helps service businesses see where visitors drop out between the first click and a completed quote request.',
        contribution: 'I built an interactive funnel and a revenue calculator. Owners can enter their own numbers to estimate what one more quote a week could be worth.',
        alt: 'Yesward shows the path from a visitor’s first click to a quote request',
        links: ['Visit Yesward'],
      },
      wee: {
        role: 'Creator · Open source',
        lead: 'Can a cheaper AI model review a pull request just as well? WEE replays the same inputs to compare cost and decisions.',
        contribution: 'I built an evaluator that checks how often the models agree. A developer approves any switch.',
        alt: 'WEE workflow editor with templates and a canvas for adding steps',
        links: ['GitHub', 'Model comparison', 'Case study', 'Architecture', 'Design decisions'],
      },
      pat: {
        role: 'Technical founder',
        status: 'Launched Aug 2026',
        lead: 'Planning a trip through Patagonia means piecing together trail guides, town maps and places to stay across dozens of tabs.',
        contribution: 'I designed and built a single place to explore a destination, compare nearby hikes and find accommodation. I led the product from concept to launch.',
        alt: 'Plan Patagonia travel planner for exploring destinations and trails',
        links: ['Visit Plan Patagonia'],
      },
      kafka: {
        role: 'Creator · Open source',
        lead: 'Go services that use Kafka often duplicate the code for connections, retries and error handling. Each copy can behave a little differently.',
        contribution: 'I built a shared SDK that waits for all in-sync replicas to acknowledge a write by default. Teams can override that setting per service.',
        links: ['GitHub'],
      },
    },
    kafka: {
      label: 'Diagram: a Go service calls go-kafka-sdk, which retries and writes to three Kafka brokers. The write counts only after every in-sync replica confirms it. Each service can override that setting.',
      delivered: 'delivered · 3/3 replicas',
      retries: 'retries handled',
      override: 'acks override',
      config: 'service config',
      acked: 'acks=all · every in-sync replica',
    },
  },

  depth: {
    title: 'Problems cut across layers.',
    titleEm: 'So do I.',
    pause: 'Pause diagrams',
    play: 'Play diagrams',
    layers: [
      { title: 'Product', description: 'I turn a rough brief into a prototype so the team can test the riskiest assumption first.' },
      { title: 'Engineering', description: 'I build the interface, APIs and data model, then connect them to the AI workflows behind the product.' },
      { title: 'Platform', description: 'I turn repetitive work into tools that let engineers run, check and ship changes themselves.' },
      { title: 'Operations', description: 'I trace slow requests, track cloud costs and put limits on what each service can access.' },
    ],
    canvas: {
      agent: 'agent',
      data: 'data',
      dataModel: 'data model',
      live: 'live',
      automate: 'automate',
      validate: 'validate',
      ship: 'ship',
    },
  },

  stack: {
    title: 'What I build with.',
    areas: [
      { name: 'Languages', tools: ['TypeScript', 'Python', 'Go', 'PHP', 'Bash'] },
      { name: 'Frameworks', tools: ['Node.js', 'React', 'Next.js', 'FastAPI', 'Prisma'] },
      { name: 'Data', tools: ['PostgreSQL', 'MySQL', 'Redis', 'Kafka', 'Polars', 'Data pipelines', 'Query optimization'] },
      { name: 'Architecture', tools: ['Microservices', 'Event-driven', 'Distributed systems', 'Background workers', 'SDKs'] },
      { name: 'Testing', tools: ['pytest', 'Jest', 'go test', 'Playwright', 'Selenium'] },
      { name: 'Infrastructure', tools: ['Linux', 'AWS', 'Docker', 'Kubernetes', 'Terraform', 'Cloudflare', 'CI/CD'] },
      { name: 'Observability', tools: ['Prometheus', 'Grafana', 'CloudWatch', 'Observability'] },
      { name: 'AI', tools: ['LLM APIs', 'RAG', 'LangGraph', 'LangSmith', 'Prompt engineering', 'Tool calling', 'Structured outputs', 'Embeddings', 'Code agents', 'MCP'] },
    ],
  },

  leverage: {
    title: 'Generating options is easy now.',
    titleEm: 'Choosing is the job.',
    captions: [
      { title: 'Messy ideas', say: 'AI makes options cheap. Ideas, drafts and prototypes everywhere.' },
      { title: 'Judgment', say: 'I clarify the problem and make the product calls.' },
      { title: 'Execution', say: 'One path, built and shipped. I own it end to end.' },
      { title: 'Business outcomes', say: 'Done means a number moved.' },
    ],
  },

  writing: {
    title: 'Essays.',
    intro: 'On engineering, product, and the parts of the job I’m still figuring out.',
    minutes: '{n} min read',
  },

  essay: {
    essays: 'Essays',
    essay: 'Essay',
    by: 'By Matt P. S.',
    previous: 'Previous essay',
    next: 'Next essay',
    backTo: 'Back to',
    all: 'All essays',
    readIn: 'Read in',
    codeLanguage: 'Code language',
  },

  contact: {
    ask: 'Have something to build?',
    talk: 'Let’s talk.',
    lead: 'Tell me what you’re building, where you’re stuck and what you need from your next hire.',
    bookIntro: 'Book an intro call',
    copy: 'Copy',
    copied: 'Copied',
    emailCopied: 'E-mail copied',
    note: '30 minutes, no prep needed.',
    fit: 'Fit',
    bestFit: 'Best fit',
    bestFitItems: [
      'Startups and established companies',
      'Product-focused engineering',
      'AI-enabled products',
      'Complex business workflows',
      '0 to 1, and scaling products',
    ],
    openTo: 'Open to',
    openToItems: ['Founding Engineer roles', 'Product Engineer roles', 'Full-stack and AI Engineer roles'],
    speaks: 'Speaks',
    speaksValue: 'English, Spanish, Portuguese',
    footer: 'Footer',
    basedIn: 'Based in',
    city: 'Vancouver',
    localTime: 'local time',
    elsewhere: 'Elsewhere',
    resume: 'Résumé (PDF)',
    colophon: 'Colophon',
    setIn: 'Set in Helvetica Neue.',
    byHand: 'Designed and built by hand.',
    backToTop: 'Back to top',
  },
};

export type Dict = typeof en;
export default en;
