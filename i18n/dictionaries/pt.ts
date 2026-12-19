import type { Dict } from './en';

const pt: Dict = {
  meta: {
    title: 'Matt P. S. — Engenheiro de Produto, Full-stack e IA',
    description:
      'Matt P. S. desenvolve produtos de IA para empresas e criou o WEE, ferramenta open source que compara modelos de IA na revisão de pull requests.',
    ogAlt: 'Matt P. S. — Engenheiro de Produto, Full-stack e IA. Da ambiguidade à produção.',
  },

  nav: {
    sections: 'Seções da página',
    links: {
      projects: 'Projetos',
      depth: 'Atuação',
      toolkit: 'Stack',
      leverage: 'Alavancagem',
      writing: 'Textos',
      contact: 'Contato',
    },
    menu: 'Menu',
    close: 'Fechar',
    toDark: 'Mudar para o tema escuro',
    toLight: 'Mudar para o tema claro',
    language: 'Idioma',
  },

  bookCall: 'Marcar uma call',

  hero: {
    title: ['Da ambiguidade', 'à produção.'],
    titleFit: 0.95,
    dek: 'Desenvolvo produtos de IA para empresas, dos agentes que automatizam fluxos de trabalho às interfaces que as equipes usam no dia a dia.',
    ask: 'Pergunte o que quiser',
    askSubject: 'Olá, Matt',
    portraitAlt: 'Retrato de Matt P. S.',
    verified: 'Verificado',
    role: ['Engenheiro de produto', 'Software, IA e dados'],
    location: 'Vancouver, BC',
    bio: '5+ anos levando produtos do briefing do CEO à produção. Entrego agentes de IA, pipelines de dados e as interfaces que as pessoas usam todo dia.',
    areasLabel: 'No que eu trabalho',
    areas: {
      product: { title: 'Produto', sub: 'Estratégia, execução, impacto' },
      engineering: { title: 'Engenharia', sub: 'Full-stack, sistemas distribuídos' },
      data: { title: 'Dados', sub: 'Pipelines, analytics, escala' },
      ai: { title: 'IA', sub: 'Agentes, RAG, avaliação de modelos' },
    },
  },

  work: {
    title: 'Projetos selecionados.',
    previous: 'Projeto anterior',
    next: 'Próximo projeto',
    pause: 'Pausar rotação automática',
    play: 'Retomar rotação automática',
    choose: 'Escolha um projeto',
    role: 'Função',
    status: 'Status',
    built: 'O que eu construí',
    stack: 'Stack',
    openSource: 'Open source',
    updated: 'Atualizado em {date}',
    projects: {
      yesward: {
        role: 'Engenheiro de produto',
        status: 'Projeto atual',
        lead: 'O Yesward mostra a empresas de serviços onde os visitantes desistem entre o primeiro clique e o pedido de orçamento enviado.',
        contribution: 'Construí um funil interativo e uma calculadora de receita. O dono do negócio coloca os próprios números e estima quanto valeria um orçamento a mais por semana.',
        alt: 'O Yesward mostra o caminho do primeiro clique de um visitante até o pedido de orçamento',
        links: ['Visitar o Yesward'],
      },
      wee: {
        role: 'Criador · Projeto pessoal open source',
        lead: 'Um modelo de IA mais barato revisa um pull request tão bem quanto? O WEE repete as mesmas entradas para comparar custo e decisões.',
        contribution: 'Construí um avaliador que mede com que frequência os modelos concordam. Qualquer troca passa pela aprovação de um desenvolvedor.',
        alt: 'Editor de workflows do WEE com templates e um canvas para adicionar etapas',
        links: ['GitHub', 'Comparação de modelos', 'Estudo de caso', 'Arquitetura', 'Decisões de design'],
      },
      pat: {
        role: 'Fundador técnico',
        status: 'Lançado em ago. 2026',
        lead: 'Planejar uma viagem pela Patagônia é juntar guias de trilha, mapas de cidades e opções de hospedagem espalhados em dezenas de abas.',
        contribution: 'Desenhei e construí um lugar só para explorar um destino, comparar trilhas próximas e achar hospedagem. Liderei o produto do conceito ao lançamento.',
        alt: 'Plan Patagonia, planejador de viagens para explorar destinos e trilhas',
        links: ['Visitar o Plan Patagonia'],
      },
      kafka: {
        role: 'Criador · Open source',
        lead: 'Serviços em Go que usam Kafka costumam duplicar o código de conexão, retries e tratamento de erros. Cada cópia pode se comportar de um jeito um pouco diferente.',
        contribution: 'Construí um SDK compartilhado que, por padrão, espera todas as réplicas in-sync confirmarem uma escrita. Cada time pode mudar essa configuração por serviço.',
        links: ['GitHub'],
      },
    },
    kafka: {
      label: 'Diagrama: um serviço em Go chama o go-kafka-sdk, que faz retries e grava em três brokers Kafka. A escrita só conta depois que todas as réplicas in-sync confirmam. Cada serviço pode mudar essa configuração.',
      delivered: 'entregue · 3/3 réplicas',
      retries: 'retries tratados',
      override: 'override de acks',
      config: 'config do serviço',
      acked: 'acks=all · toda réplica in-sync',
    },
  },

  depth: {
    title: 'Problemas atravessam camadas.',
    titleEm: 'Eu também.',
    pause: 'Pausar diagramas',
    play: 'Reproduzir diagramas',
    layers: [
      { title: 'Produto', description: 'Transformo um briefing vago em protótipo para o time testar primeiro a hipótese mais arriscada.' },
      { title: 'Engenharia', description: 'Construo a interface, as APIs e o modelo de dados, e conecto tudo aos fluxos de IA por trás do produto.' },
      { title: 'Plataforma', description: 'Transformo trabalho repetitivo em ferramentas para os engenheiros rodarem, validarem e subirem mudanças por conta própria.' },
      { title: 'Operações', description: 'Rastreio requisições lentas, acompanho custos de cloud e limito o que cada serviço pode acessar.' },
    ],
    canvas: {
      agent: 'agente',
      data: 'dados',
      dataModel: 'modelagem',
      live: 'no ar',
      automate: 'automatizar',
      validate: 'validar',
      ship: 'entregar',
    },
  },

  stack: {
    title: 'Com o que eu construo.',
    label: 'Diagrama das ferramentas que uso, da interface à API, IA e dados, com testes, observabilidade e infraestrutura por baixo.',
    legend: { core: 'uso diário', also: 'também em produção', gate: 'teste em cada etapa' },
  },

  leverage: {
    title: 'Gerar opções ficou fácil.',
    titleEm: 'O trabalho é escolher.',
    captions: [
      { title: 'Ideias soltas', say: 'A IA barateou as opções. Ideias, rascunhos e protótipos por todo lado.' },
      { title: 'Critério', say: 'Deixo o problema claro e tomo as decisões de produto.' },
      { title: 'Execução', say: 'Um caminho, construído e entregue. Assumo tudo, de ponta a ponta.' },
      { title: 'Resultado de negócio', say: 'Só está pronto quando um número se mexe.' },
    ],
  },

  writing: {
    title: 'Textos.',
    intro: 'O que aprendi criando ferramentas de IA e decidindo quando vale a pena usá-las.',
    minutes: '{n} min de leitura',
    draft: 'Em rascunho',
    draftNote: 'Texto em andamento.',
  },

  essay: {
    essays: 'Textos',
    essay: 'Texto',
    by: 'Por Matt P. S.',
    previous: 'Texto anterior',
    next: 'Próximo texto',
    backTo: 'Voltar para',
    all: 'Todos os textos',
    readIn: 'Ler em',
    codeLanguage: 'Linguagem do código',
  },

  personal: {
    title: 'Longe',
    titleEm: 'do teclado.',
    text: [
      'Passo o tempo com arte, treino e natureza (e um bom café moído na hora). Às vezes passo horas subindo montanha e depois horas descendo.',
      'Sou gaúcho, nascido na fronteira do Brasil com a Argentina. É difícil superar um mate, e costela ou matambre no fogo de chão.',
      'Morei em Porto Alegre e depois no litoral brasileiro. Agora estou em Vancouver, perto do mar e da montanha.',
    ],
    photos: {
      fitzRoy: { place: 'Fitz Roy, Patagônia', alt: 'Matt em pé sobre pedras, em frente ao Fitz Roy e a um lago turquesa' },
      horse: { place: 'El Calafate, Argentina', alt: 'Matt a cavalo na estepe seca perto de El Calafate' },
      theatre: { place: 'The Orpheum, Vancouver', alt: 'Matt apoiado em uma balaustrada de pedra no teatro Orpheum' },
    },
    routeLabel: 'Lugares onde morei, em ordem',
    route: ['Fronteira Brasil–Argentina', 'Porto Alegre', 'Litoral brasileiro', 'Vancouver, BC'],
  },

  contact: {
    ask: 'Tem algo para construir?',
    talk: 'Vamos conversar.',
    lead: 'Me conta o que você está construindo, onde travou e o que precisa da sua próxima contratação.',
    bookIntro: 'Marcar uma conversa inicial',
    copy: 'Copiar',
    copied: 'Copiado',
    emailCopied: 'E-mail copiado',
    note: '30 minutos, sem precisar preparar nada.',
    fit: 'Perfil',
    bestFit: 'Onde me encaixo melhor',
    bestFitItems: [
      'Startups e empresas consolidadas',
      'Engenharia com foco em produto',
      'Produtos com IA',
      'Fluxos de negócio complexos',
      'Do 0 ao 1 e produtos em escala',
    ],
    openTo: 'Aberto a',
    openToItems: ['Vagas de Founding Engineer', 'Vagas de Engenheiro de Produto', 'Vagas de Engenheiro Full-stack e de IA'],
    speaks: 'Idiomas',
    speaksValue: 'Inglês, espanhol, português',
    footer: 'Rodapé',
    basedIn: 'Baseado em',
    city: 'Vancouver',
    localTime: 'horário local',
    elsewhere: 'Em outros lugares',
    resume: 'Currículo (PDF)',
    colophon: 'Colofão',
    setIn: 'Composto em Helvetica Neue.',
    byHand: 'Desenhado e construído à mão.',
    backToTop: 'Voltar ao topo',
  },
};

export default pt;
