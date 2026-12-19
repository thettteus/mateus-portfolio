import type { Dict } from './en';

const de: Dict = {
  meta: {
    title: 'Matt P. S. — Product-, Full-Stack- und KI-Engineer',
    description:
      'Matt P. S. entwickelt KI-Produkte für Unternehmen und hat WEE entwickelt, ein Open-Source-Tool zum Vergleich von KI-Modellen bei Pull-Request-Reviews.',
    ogAlt: 'Matt P. S. — Product-, Full-Stack- und KI-Engineer. Vom Unklaren in Produktion.',
  },

  nav: {
    sections: 'Seitenabschnitte',
    links: {
      projects: 'Projekte',
      depth: 'Expertise',
      toolkit: 'Stack',
      leverage: 'Hebel',
      writing: 'Essays',
      contact: 'Kontakt',
    },
    menu: 'Menü',
    close: 'Schließen',
    toDark: 'Dunkles Design aktivieren',
    toLight: 'Helles Design aktivieren',
    language: 'Sprache',
  },

  bookCall: 'Call buchen',

  hero: {
    title: ['Vom Unklaren', 'in Produktion.'],
    titleFit: 1,
    dek: 'Ich entwickle KI-Produkte für Unternehmen, von Agenten, die Arbeitsabläufe automatisieren, bis zu Oberflächen, mit denen Teams täglich arbeiten.',
    ask: 'Frag mich alles',
    askSubject: 'Hallo Matt',
    portraitAlt: 'Porträt von Matt P. S.',
    verified: 'Verifiziert',
    role: ['Product Engineer', 'Software, KI und Daten'],
    location: 'Vancouver, BC',
    bio: 'Seit 5+ Jahren bringe ich Produkte vom CEO-Briefing in Produktion: KI-Agenten, Datenpipelines und Oberflächen, die täglich genutzt werden.',
    areasLabel: 'Woran ich arbeite',
    areas: {
      product: { title: 'Produkt', sub: 'Strategie, Umsetzung, Wirkung' },
      engineering: { title: 'Engineering', sub: 'Full-Stack, verteilte Systeme' },
      data: { title: 'Daten', sub: 'Pipelines, Analytics, Skalierung' },
      ai: { title: 'KI', sub: 'Agenten, RAG, Modell-Evaluierung' },
    },
  },

  work: {
    title: 'Ausgewählte Projekte.',
    previous: 'Vorheriges Projekt',
    next: 'Nächstes Projekt',
    pause: 'Automatischen Wechsel pausieren',
    play: 'Automatischen Wechsel starten',
    choose: 'Projekt wählen',
    role: 'Rolle',
    status: 'Status',
    built: 'Was ich gebaut habe',
    stack: 'Stack',
    openSource: 'Open Source',
    updated: 'Stand: {date}',
    projects: {
      yesward: {
        role: 'Product Engineer',
        status: 'Aktuelles Projekt',
        lead: 'Yesward zeigt Dienstleistern, wo Besucher zwischen dem ersten Klick und einer fertigen Angebotsanfrage abspringen.',
        contribution: 'Ich habe einen interaktiven Funnel und einen Umsatzrechner gebaut. Inhaber geben ihre eigenen Zahlen ein und sehen, was eine Anfrage mehr pro Woche wert sein könnte.',
        alt: 'Yesward zeigt den Weg vom ersten Klick eines Besuchers bis zur Angebotsanfrage',
        links: ['Zu Yesward'],
      },
      wee: {
        role: 'Autor · Open-Source-Nebenprojekt',
        lead: 'Kann ein günstigeres KI-Modell einen Pull Request genauso gut reviewen? WEE spielt dieselben Eingaben erneut ab und vergleicht Kosten und Entscheidungen.',
        contribution: 'Ich habe einen Evaluator gebaut, der misst, wie oft die Modelle übereinstimmen. Jeden Wechsel gibt ein Entwickler frei.',
        alt: 'WEE-Workflow-Editor mit Vorlagen und einer Arbeitsfläche für neue Schritte',
        links: ['GitHub', 'Modellvergleich', 'Case Study', 'Architektur', 'Designentscheidungen'],
      },
      pat: {
        role: 'Technischer Gründer',
        status: 'Gestartet im August 2026',
        lead: 'Wer eine Reise durch Patagonien plant, sucht sich Wanderführer, Ortspläne und Unterkünfte aus Dutzenden Tabs zusammen.',
        contribution: 'Ich habe eine zentrale Anlaufstelle entworfen und gebaut: Reiseziel erkunden, Wanderungen in der Nähe vergleichen, Unterkunft finden. Vom Konzept bis zum Launch lag das Produkt bei mir.',
        alt: 'Plan Patagonia: Reiseplaner zum Erkunden von Reisezielen und Wanderwegen',
        links: ['Zu Plan Patagonia'],
      },
      kafka: {
        role: 'Autor · Open Source',
        lead: 'Go-Services mit Kafka duplizieren oft den Code für Verbindungen, Retries und Fehlerbehandlung. Jede Kopie kann sich ein wenig anders verhalten.',
        contribution: 'Ich habe ein gemeinsames SDK gebaut, das standardmäßig wartet, bis alle In-Sync-Replicas einen Schreibvorgang bestätigen. Teams können das pro Service überschreiben.',
        links: ['GitHub'],
      },
    },
    kafka: {
      label: 'Diagramm: Ein Go-Service ruft go-kafka-sdk auf, das Retries übernimmt und auf drei Kafka-Broker schreibt. Der Schreibvorgang zählt erst, wenn alle In-Sync-Replicas ihn bestätigen. Jeder Service kann das überschreiben.',
      delivered: 'geliefert · 3/3 Replicas',
      retries: 'Retries erledigt',
      override: 'acks-Override',
      config: 'Service-Config',
      acked: 'acks=all · alle In-Sync-Replicas',
    },
  },

  depth: {
    title: 'Probleme halten sich nicht an Schichten.',
    titleEm: 'Ich mich auch nicht.',
    pause: 'Diagramme pausieren',
    play: 'Diagramme abspielen',
    layers: [
      { title: 'Produkt', description: 'Aus einem groben Briefing mache ich einen Prototyp, damit das Team die riskanteste Annahme zuerst testen kann.' },
      { title: 'Engineering', description: 'Ich baue Oberfläche, APIs und Datenmodell und verbinde sie mit den KI-Workflows hinter dem Produkt.' },
      { title: 'Plattform', description: 'Aus wiederkehrender Arbeit baue ich Tools, mit denen Entwickler Änderungen selbst ausführen, prüfen und ausliefern.' },
      { title: 'Betrieb', description: 'Ich verfolge langsame Requests, behalte die Cloud-Kosten im Blick und begrenze, worauf jeder Service zugreifen darf.' },
    ],
    canvas: {
      agent: 'agent',
      data: 'daten',
      dataModel: 'datenmodell',
      live: 'live',
      automate: 'automation',
      validate: 'prüfen',
      ship: 'ausliefern',
    },
  },

  stack: {
    title: 'Womit ich baue.',
    label: 'Diagramm meiner Werkzeuge, von der Oberfläche über API, KI und Daten, darunter Tests, Observability und Infrastruktur.',
    legend: { core: 'täglich im Einsatz', also: 'auch produktiv genutzt', gate: 'Test bei jedem Schritt' },
  },

  leverage: {
    title: 'Optionen zu erzeugen ist heute leicht.',
    titleEm: 'Entscheiden ist der Job.',
    captions: [
      { title: 'Lose Ideen', say: 'KI macht Optionen billig. Ideen, Entwürfe und Prototypen überall.' },
      { title: 'Urteilsvermögen', say: 'Ich kläre das Problem und treffe die Produktentscheidungen.' },
      { title: 'Umsetzung', say: 'Ein Weg, gebaut und ausgeliefert. Von Anfang bis Ende in meiner Hand.' },
      { title: 'Business-Ergebnisse', say: 'Fertig heißt: Eine Zahl hat sich bewegt.' },
    ],
  },

  writing: {
    title: 'Essays.',
    intro: 'Was ich beim Bau von KI-Tools über Kosten und technische Entscheidungen gelernt habe.',
    minutes: '{n} Min. Lesezeit',
    draft: 'Entwurf',
    draftNote: 'Wird gerade geschrieben.',
  },

  essay: {
    essays: 'Essays',
    essay: 'Essay',
    by: 'Von Matt P. S.',
    previous: 'Vorheriger Essay',
    next: 'Nächster Essay',
    backTo: 'Zurück zu',
    all: 'Alle Essays',
    readIn: 'Lesen auf',
    codeLanguage: 'Codesprache',
  },

  personal: {
    title: 'Abseits',
    titleEm: 'der Tastatur.',
    text: [
      'Meine Zeit verbringe ich mit Kunst, Training und Natur (und einem guten, frisch gemahlenen Kaffee). Manchmal gehe ich stundenlang einen Berg hinauf und dann stundenlang wieder hinunter.',
      'Ich bin Gaucho, geboren an der Grenze zwischen Brasilien und Argentinien. Ein Mate und dazu Costela oder Matambre vom Holzfeuer sind schwer zu schlagen.',
      'Ich habe in Porto Alegre gelebt, dann an der brasilianischen Küste. Jetzt bin ich in Vancouver, nah am Meer und an den Bergen.',
    ],
    photos: {
      fitzRoy: { place: 'Fitz Roy, Patagonien', alt: 'Matt steht auf Felsen vor dem Fitz Roy und einem türkisfarbenen See' },
      horse: { place: 'El Calafate, Argentinien', alt: 'Matt zu Pferd in der trockenen Steppe bei El Calafate' },
      theatre: { place: 'The Orpheum, Vancouver', alt: 'Matt lehnt an einer Steinbalustrade im Orpheum-Theater' },
    },
    routeLabel: 'Orte, an denen ich gelebt habe, der Reihe nach',
    route: ['Grenze Brasilien–Argentinien', 'Porto Alegre', 'Brasilianische Küste', 'Vancouver, BC'],
  },

  contact: {
    ask: 'Du willst etwas bauen?',
    talk: 'Lass uns reden.',
    lead: 'Erzähl mir, was du baust, wo du feststeckst und was deine nächste Neueinstellung mitbringen soll.',
    bookIntro: 'Erstgespräch buchen',
    copy: 'Kopieren',
    copied: 'Kopiert',
    emailCopied: 'E-Mail kopiert',
    note: '30 Minuten, keine Vorbereitung nötig.',
    fit: 'Fit',
    bestFit: 'Passt am besten',
    bestFitItems: [
      'Start-ups und etablierte Unternehmen',
      'Produktorientiertes Engineering',
      'KI-gestützte Produkte',
      'Komplexe Geschäftsprozesse',
      'Von 0 auf 1 und Produkte, die skalieren',
    ],
    openTo: 'Offen für',
    openToItems: ['Rollen als Founding Engineer', 'Rollen als Product Engineer', 'Rollen als Full-Stack- und KI-Engineer'],
    speaks: 'Sprachen',
    speaksValue: 'Englisch, Spanisch, Portugiesisch',
    footer: 'Fußzeile',
    basedIn: 'Standort',
    city: 'Vancouver',
    localTime: 'Ortszeit',
    elsewhere: 'Anderswo',
    resume: 'Lebenslauf (PDF)',
    colophon: 'Kolophon',
    setIn: 'Gesetzt aus der Helvetica Neue.',
    byHand: 'Von Hand gestaltet und gebaut.',
    backToTop: 'Nach oben',
  },
};

export default de;
