import type { Dict } from './en';

const zh: Dict = {
  meta: {
    title: 'Matt P. S. — 产品、全栈与 AI 工程师',
    description:
      'Matt P. S.，常驻温哥华的产品、全栈与 AI 工程师，从需求到上线全程负责。看看 Yesward、Plan Patagonia 和他的开源项目。',
    ogAlt: 'Matt P. S. — 产品、全栈与 AI 工程师。从模糊需求到正式上线。',
  },

  nav: {
    sections: '页面导航',
    links: {
      projects: '作品',
      depth: '专长',
      toolkit: '技术栈',
      leverage: '取舍',
      writing: '文章',
      contact: '联系',
    },
    menu: '菜单',
    close: '关闭',
    toDark: '切换到深色模式',
    toLight: '切换到浅色模式',
    language: '语言',
  },

  bookCall: '预约通话',

  hero: {
    title: ['从模糊需求', '到正式上线。'],
    titleFit: 1,
    dek: '产品、全栈与 AI 工程师，端到端交付。',
    ask: '有问题尽管问',
    askSubject: '你好，Matt',
    portraitAlt: 'Matt P. S. 的肖像',
    verified: '已认证',
    role: ['产品工程师', '软件、AI 与数据'],
    location: '加拿大温哥华',
    bio: '直接与科技公司的 CEO 合作，把产品从最初的需求一路做到上线。',
    areasLabel: '我的工作领域',
    areas: {
      product: { title: '产品', sub: '策略、执行、成效' },
      engineering: { title: '工程', sub: '全栈、分布式系统' },
      data: { title: '数据', sub: '数据管道、分析、规模化' },
      ai: { title: 'AI', sub: 'LLM 应用、智能体、RAG' },
    },
  },

  work: {
    title: '精选作品。',
    previous: '上一个项目',
    next: '下一个项目',
    pause: '暂停自动轮播',
    play: '开启自动轮播',
    choose: '选择项目',
    role: '角色',
    status: '状态',
    built: '我做了什么',
    stack: '技术栈',
    openSource: '开源',
    updated: '更新于 {date}',
    projects: {
      yesward: {
        role: '产品工程师',
        status: '当前项目',
        lead: 'Yesward 帮服务型企业看清：从访客第一次点击到提交询价，人是在哪一步流失的。',
        contribution: '我做了交互式转化漏斗和收入计算器。企业主可以填入自己的数据，估算每周多一单询价能值多少钱。',
        alt: 'Yesward 展示访客从第一次点击到提交询价的路径',
        links: ['访问 Yesward'],
      },
      wee: {
        role: '作者 · 开源',
        lead: '换一个更便宜的 AI 模型来审 PR，效果能一样好吗？WEE 用相同的输入重放，对比成本和判断结果。',
        contribution: '我做了一个评估器，统计不同模型结论一致的比例。要不要切换模型，由开发者确认。',
        alt: 'WEE 工作流编辑器，带模板和可添加步骤的画布',
        links: ['GitHub', '模型对比', '案例研究', '架构', '设计决策'],
      },
      pat: {
        role: '技术创始人',
        status: '2026 年 8 月上线',
        lead: '规划一趟巴塔哥尼亚之旅，往往要在几十个标签页之间拼凑步道指南、小镇地图和住宿信息。',
        contribution: '我设计并开发了一个一站式平台：探索目的地、比较周边徒步路线、查找住宿。产品从概念到上线由我主导。',
        alt: 'Plan Patagonia 旅行规划工具，用于探索目的地和步道',
        links: ['访问 Plan Patagonia'],
      },
      kafka: {
        role: '作者 · 开源',
        lead: '使用 Kafka 的 Go 服务，常常各自重复编写连接、重试和错误处理代码，每份实现的行为都可能略有出入。',
        contribution: '我做了一个共享 SDK，默认要等所有同步副本（ISR）确认后，写入才算成功。各团队可以按服务覆盖这一设置。',
        links: ['GitHub'],
      },
    },
    kafka: {
      label: '示意图：Go 服务调用 go-kafka-sdk，由它负责重试并写入三个 Kafka broker。只有所有同步副本都确认后，写入才算成功。每个服务都可以覆盖这一设置。',
      delivered: '已送达 · 3/3 副本',
      retries: '重试已处理',
      override: 'acks 覆盖',
      config: '服务配置',
      acked: 'acks=all · 全部同步副本',
    },
  },

  depth: {
    title: '问题往往横跨多个层面。',
    titleEm: '我也一样。',
    pause: '暂停示意图',
    play: '播放示意图',
    layers: [
      { title: '产品', description: '我把粗略的需求做成原型，让团队先验证风险最大的假设。' },
      { title: '工程', description: '我负责界面、API 和数据模型，再把它们接入产品背后的 AI 工作流。' },
      { title: '平台', description: '我把重复性工作做成工具，让工程师自己就能运行、检查和发布变更。' },
      { title: '运维', description: '我排查慢请求、跟踪云成本，并限定每个服务能访问的资源。' },
    ],
    canvas: {
      agent: '智能体',
      data: '数据',
      dataModel: '数据模型',
      live: '在线',
      automate: '自动化',
      validate: '验证',
      ship: '发布',
    },
  },

  stack: {
    title: '我的技术栈。',
    areas: [
      { name: '编程语言', tools: ['TypeScript', 'Python', 'Go', 'PHP', 'Bash'] },
      { name: '框架', tools: ['Node.js', 'React', 'Next.js', 'FastAPI', 'Prisma'] },
      { name: '数据', tools: ['PostgreSQL', 'MySQL', 'Redis', 'Kafka', 'Polars', '数据管道', '查询优化'] },
      { name: '架构', tools: ['微服务', '事件驱动', '分布式系统', '后台任务', 'SDK'] },
      { name: '测试', tools: ['pytest', 'Jest', 'go test', 'Playwright', 'Selenium'] },
      { name: '基础设施', tools: ['Linux', 'AWS', 'Docker', 'Kubernetes', 'Terraform', 'Cloudflare', 'CI/CD'] },
      { name: '可观测性', tools: ['Prometheus', 'Grafana', 'CloudWatch', '可观测性'] },
      { name: 'AI', tools: ['LLM API', 'RAG', 'LangGraph', 'LangSmith', '提示词工程', '工具调用', '结构化输出', '向量嵌入', '编程智能体', 'MCP'] },
    ],
  },

  leverage: {
    title: '生成方案已经不难。',
    titleEm: '难的是取舍。',
    captions: [
      { title: '杂乱的想法', say: '有了 AI，方案变得廉价。想法、草稿、原型遍地都是。' },
      { title: '判断', say: '我把问题理清楚，做出产品决策。' },
      { title: '执行', say: '选定一条路，做出来并上线。从头到尾由我负责。' },
      { title: '业务成果', say: '指标动了，才算完成。' },
    ],
  },

  writing: {
    title: '文章。',
    intro: '关于工程、产品，以及这份工作里我仍在摸索的部分。',
    minutes: '阅读约 {n} 分钟',
  },

  essay: {
    essays: '文章',
    essay: '文章',
    by: '作者：Matt P. S.',
    previous: '上一篇',
    next: '下一篇',
    backTo: '返回',
    all: '所有文章',
    readIn: '阅读语言',
    codeLanguage: '代码语言',
  },

  contact: {
    ask: '有想做的东西？',
    talk: '聊聊吧。',
    lead: '告诉我你在做什么、卡在哪里，以及你希望下一位新成员带来什么。',
    bookIntro: '预约初步沟通',
    copy: '复制',
    copied: '已复制',
    emailCopied: '邮箱已复制',
    note: '30 分钟，无需准备。',
    fit: '合作方向',
    bestFit: '最适合',
    bestFitItems: [
      '初创公司和成熟企业',
      '以产品为导向的工程',
      'AI 驱动的产品',
      '复杂的业务流程',
      '从 0 到 1，以及产品规模化',
    ],
    openTo: '考虑职位',
    openToItems: ['创始工程师', '产品工程师', '全栈与 AI 工程师'],
    speaks: '语言',
    speaksValue: '英语、西班牙语、葡萄牙语',
    footer: '页脚',
    basedIn: '所在地',
    city: '温哥华',
    localTime: '当地时间',
    elsewhere: '其他平台',
    resume: '简历（PDF）',
    colophon: '关于本站',
    setIn: '字体：Helvetica Neue。',
    byHand: '亲手设计与开发。',
    backToTop: '返回顶部',
  },
};

export default zh;
