import type { Dict } from './en';

const fr: Dict = {
  meta: {
    title: 'Matt P. S. — Ingénieur produit, full-stack et IA',
    description:
      'Matt P. S. développe des produits d’IA pour les entreprises et a créé WEE, un outil open source qui compare des modèles d’IA lors de la revue de pull requests.',
    ogAlt: 'Matt P. S. — Ingénieur produit, full-stack et IA. De l’ambiguïté à la production.',
  },

  nav: {
    sections: 'Sections de la page',
    links: {
      projects: 'Projets',
      depth: 'Expertise',
      toolkit: 'Stack',
      leverage: 'Levier',
      writing: 'Essais',
      contact: 'Contact',
    },
    menu: 'Menu',
    close: 'Fermer',
    toDark: 'Passer au thème sombre',
    toLight: 'Passer au thème clair',
    language: 'Langue',
  },

  bookCall: 'Réserver un appel',

  hero: {
    title: ['De l’ambiguïté', 'à la production.'],
    titleFit: 1,
    dek: 'Je conçois des produits d’IA pour les entreprises, des agents qui automatisent les tâches aux interfaces que les équipes utilisent au quotidien.',
    ask: 'Posez-moi vos questions',
    askSubject: 'Bonjour Matt',
    portraitAlt: 'Portrait de Matt P. S.',
    verified: 'Vérifié',
    role: ['Ingénieur produit', 'Logiciel, IA et données'],
    location: 'Vancouver, BC',
    bio: '5+ ans à mener des produits du brief du CEO à la production. Agents IA, pipelines de données et les interfaces utilisées au quotidien.',
    areasLabel: 'Mes domaines',
    areas: {
      product: { title: 'Produit', sub: 'Stratégie, exécution, impact' },
      engineering: { title: 'Ingénierie', sub: 'Full-stack, systèmes distribués' },
      data: { title: 'Données', sub: 'Pipelines, analytique, scalabilité' },
      ai: { title: 'IA', sub: 'Agents, RAG, évaluation de modèles' },
    },
  },

  work: {
    title: 'Sélection de projets.',
    previous: 'Projet précédent',
    next: 'Projet suivant',
    pause: 'Mettre en pause la rotation automatique',
    play: 'Lancer la rotation automatique',
    choose: 'Choisir un projet',
    role: 'Rôle',
    status: 'Statut',
    built: 'Ce que j’ai construit',
    stack: 'Stack',
    openSource: 'Open source',
    updated: 'Mis à jour : {date}',
    projects: {
      yesward: {
        role: 'Ingénieur produit',
        status: 'En cours',
        lead: 'Yesward aide les entreprises de services à voir où leurs visiteurs décrochent, entre le premier clic et la demande de devis envoyée.',
        contribution: 'J’ai construit un tunnel de conversion interactif et un calculateur de revenus. Les dirigeants entrent leurs propres chiffres pour estimer ce que pourrait valoir un devis de plus par semaine.',
        alt: 'Yesward montre le parcours d’un visiteur, du premier clic à la demande de devis',
        links: ['Voir Yesward'],
      },
      wee: {
        role: 'Créateur · Projet personnel open source',
        lead: 'Un modèle d’IA moins cher peut-il relire une pull request aussi bien ? WEE rejoue les mêmes entrées pour comparer coûts et décisions.',
        contribution: 'J’ai construit un évaluateur qui mesure à quelle fréquence les modèles sont d’accord. Tout changement de modèle passe par la validation d’un développeur.',
        alt: 'L’éditeur de workflows de WEE, avec des templates et un canevas pour ajouter des étapes',
        links: ['GitHub', 'Comparaison des modèles', 'Étude de cas', 'Architecture', 'Choix de conception'],
      },
      pat: {
        role: 'Fondateur technique',
        status: 'Lancé en août 2026',
        lead: 'Préparer un voyage en Patagonie, c’est jongler entre guides de randonnée, plans de villes et hébergements, sur des dizaines d’onglets.',
        contribution: 'J’ai conçu et développé un outil unique pour explorer une destination, comparer les randonnées à proximité et trouver un hébergement. J’ai mené le produit de l’idée au lancement.',
        alt: 'Plan Patagonia, un planificateur de voyage pour explorer destinations et sentiers',
        links: ['Voir Plan Patagonia'],
      },
      kafka: {
        role: 'Créateur · Open source',
        lead: 'Les services Go qui utilisent Kafka dupliquent souvent le code de connexion, de retries et de gestion des erreurs. Chaque copie peut se comporter un peu différemment.',
        contribution: 'J’ai construit un SDK commun qui, par défaut, attend que tous les réplicas synchronisés confirment une écriture. Chaque équipe peut changer ce réglage service par service.',
        links: ['GitHub'],
      },
    },
    kafka: {
      label: 'Schéma : un service Go appelle go-kafka-sdk, qui gère les retries et écrit sur trois brokers Kafka. L’écriture ne compte qu’une fois confirmée par chaque réplica synchronisé. Chaque service peut modifier ce réglage.',
      delivered: 'livré · 3/3 réplicas',
      retries: 'retries gérés',
      override: 'acks surchargé',
      config: 'config service',
      acked: 'acks=all · chaque réplica en sync',
    },
  },

  depth: {
    title: 'Les problèmes traversent les couches.',
    titleEm: 'Moi aussi.',
    pause: 'Mettre les schémas en pause',
    play: 'Lancer les schémas',
    layers: [
      { title: 'Produit', description: 'Je transforme un brief flou en prototype, pour que l’équipe teste d’abord l’hypothèse la plus risquée.' },
      { title: 'Ingénierie', description: 'Je construis l’interface, les API et le modèle de données, puis je les branche aux workflows d’IA du produit.' },
      { title: 'Plateforme', description: 'Je transforme les tâches répétitives en outils, pour que les ingénieurs lancent, vérifient et livrent leurs changements eux-mêmes.' },
      { title: 'Opérations', description: 'Je traque les requêtes lentes, je suis les coûts cloud et je limite ce à quoi chaque service a accès.' },
    ],
    canvas: {
      agent: 'agent',
      data: 'données',
      dataModel: 'schéma',
      live: 'en ligne',
      automate: 'automatiser',
      validate: 'valider',
      ship: 'livrer',
    },
  },

  stack: {
    title: 'Mes outils.',
    label: 'Schéma des outils que j’utilise, de l’interface à l’API, l’IA et les données, avec tests, observabilité et infrastructure en dessous.',
    legend: { core: 'usage quotidien', also: 'aussi en production', gate: 'test à chaque étape' },
  },

  leverage: {
    title: 'Générer des options est devenu facile.',
    titleEm: 'Choisir, c’est le métier.',
    captions: [
      { title: 'Idées en vrac', say: 'Avec l’IA, les options coûtent peu. Des idées, des brouillons et des prototypes partout.' },
      { title: 'Jugement', say: 'Je clarifie le problème et je tranche les choix produit.' },
      { title: 'Exécution', say: 'Une seule voie, construite et livrée. J’en suis responsable de bout en bout.' },
      { title: 'Résultats business', say: 'C’est fini quand un chiffre a bougé.' },
    ],
  },

  writing: {
    title: 'Essais.',
    intro: 'Ce que la création d’outils d’IA m’a appris sur les coûts et les choix techniques.',
    minutes: '{n} min de lecture',
    draft: 'Brouillon',
    draftNote: 'En cours d’écriture.',
  },

  essay: {
    essays: 'Essais',
    essay: 'Essai',
    by: 'Par Matt P. S.',
    previous: 'Essai précédent',
    next: 'Essai suivant',
    backTo: 'Retour à',
    all: 'Tous les essais',
    readIn: 'Lire en',
    codeLanguage: 'Langage du code',
  },

  personal: {
    title: 'Loin',
    titleEm: 'du clavier.',
    text: [
      'Je passe mon temps entre l’art, le sport et la nature (et un bon café fraîchement moulu). Parfois, je passe des heures à gravir une montagne, puis des heures à en redescendre.',
      'Je suis gaucho, né à la frontière entre le Brésil et l’Argentine. Difficile de faire mieux qu’un maté, et une costela ou un matambre au feu de bois.',
      'J’ai vécu à Porto Alegre, puis sur la côte brésilienne. Je suis maintenant à Vancouver, près de la mer et des montagnes.',
    ],
    photos: {
      fitzRoy: { place: 'Fitz Roy, Patagonie', alt: 'Matt debout sur des rochers devant le Fitz Roy et un lac turquoise' },
      horse: { place: 'El Calafate, Argentine', alt: 'Matt à cheval dans la steppe sèche près d’El Calafate' },
      theatre: { place: 'The Orpheum, Vancouver', alt: 'Matt appuyé sur une balustrade en pierre au théâtre Orpheum' },
    },
    routeLabel: 'Les endroits où j’ai vécu, dans l’ordre',
    route: ['Frontière Brésil–Argentine', 'Porto Alegre', 'Côte brésilienne', 'Vancouver, BC'],
  },

  contact: {
    ask: 'Un projet à construire ?',
    talk: 'Parlons-en.',
    lead: 'Dites-moi ce que vous construisez, où vous bloquez et ce que vous attendez de votre prochaine recrue.',
    bookIntro: 'Réserver un premier appel',
    copy: 'Copier',
    copied: 'Copié',
    emailCopied: 'E-mail copié',
    note: '30 minutes, sans préparation.',
    fit: 'Profil',
    bestFit: 'Idéal pour',
    bestFitItems: [
      'Startups et entreprises établies',
      'Ingénierie orientée produit',
      'Produits intégrant l’IA',
      'Processus métier complexes',
      'De 0 à 1, et passage à l’échelle',
    ],
    openTo: 'Ouvert à',
    openToItems: ['Postes d’ingénieur fondateur', 'Postes d’ingénieur produit', 'Postes d’ingénieur full-stack et IA'],
    speaks: 'Langues',
    speaksValue: 'Anglais, espagnol, portugais',
    footer: 'Pied de page',
    basedIn: 'Basé à',
    city: 'Vancouver',
    localTime: 'heure locale',
    elsewhere: 'Ailleurs',
    resume: 'CV (PDF)',
    colophon: 'Colophon',
    setIn: 'Composé en Helvetica Neue.',
    byHand: 'Conçu et développé à la main.',
    backToTop: 'Retour en haut',
  },
};

export default fr;
