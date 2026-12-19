import type { Dict } from './en';

const es: Dict = {
  meta: {
    title: 'Matt P. S. — Ingeniero de producto, full-stack e IA',
    description:
      'Matt P. S. desarrolla productos de IA para empresas y creó WEE, una herramienta de código abierto que compara modelos de IA al revisar pull requests.',
    ogAlt: 'Matt P. S. — Ingeniero de producto, full-stack e IA. De la ambigüedad a producción.',
  },

  nav: {
    sections: 'Secciones de la página',
    links: {
      projects: 'Proyectos',
      depth: 'Experiencia',
      toolkit: 'Stack',
      leverage: 'Enfoque',
      writing: 'Ensayos',
      contact: 'Contacto',
    },
    menu: 'Menú',
    close: 'Cerrar',
    toDark: 'Cambiar a tema oscuro',
    toLight: 'Cambiar a tema claro',
    language: 'Idioma',
  },

  bookCall: 'Reserva una llamada',

  hero: {
    title: ['De la ambigüedad', 'a producción.'],
    titleFit: 0.86,
    dek: 'Desarrollo productos de IA para empresas, desde los agentes que automatizan flujos de trabajo hasta las interfaces que los equipos usan a diario.',
    ask: 'Pregúntame lo que quieras',
    askSubject: 'Hola, Matt',
    portraitAlt: 'Retrato de Matt P. S.',
    verified: 'Verificado',
    role: ['Ingeniero de producto', 'Software, IA y datos'],
    location: 'Vancouver, BC',
    bio: '5+ años llevando productos del brief del CEO a producción: agentes de IA, pipelines de datos e interfaces de uso diario.',
    areasLabel: 'En qué trabajo',
    areas: {
      product: { title: 'Producto', sub: 'Estrategia, ejecución, impacto' },
      engineering: { title: 'Ingeniería', sub: 'Full-stack, sistemas distribuidos' },
      data: { title: 'Datos', sub: 'Pipelines, analítica, escala' },
      ai: { title: 'IA', sub: 'Agentes, RAG, evaluación de modelos' },
    },
  },

  work: {
    title: 'Proyectos destacados.',
    previous: 'Proyecto anterior',
    next: 'Proyecto siguiente',
    pause: 'Pausar rotación automática',
    play: 'Reanudar rotación automática',
    choose: 'Elige un proyecto',
    role: 'Rol',
    status: 'Estado',
    built: 'Qué construí',
    stack: 'Stack',
    openSource: 'Código abierto',
    updated: 'Actualizado: {date}',
    projects: {
      yesward: {
        role: 'Ingeniero de producto',
        status: 'Proyecto actual',
        lead: 'Yesward ayuda a negocios de servicios a ver en qué punto se van los visitantes, entre el primer clic y la solicitud de presupuesto.',
        contribution: 'Construí un embudo interactivo y una calculadora de ingresos. Los dueños ponen sus propios números y estiman cuánto podría valer un presupuesto más por semana.',
        alt: 'Yesward muestra el recorrido desde el primer clic de un visitante hasta la solicitud de presupuesto',
        links: ['Visitar Yesward'],
      },
      wee: {
        role: 'Creador · Proyecto personal de código abierto',
        lead: '¿Puede un modelo de IA más barato revisar un pull request igual de bien? WEE repite las mismas entradas para comparar costo y decisiones.',
        contribution: 'Construí un evaluador que mide cuánto coinciden los modelos. Cualquier cambio de modelo lo aprueba un desarrollador.',
        alt: 'Editor de flujos de WEE con plantillas y un lienzo para agregar pasos',
        links: ['GitHub', 'Comparación de modelos', 'Caso de estudio', 'Arquitectura', 'Decisiones de diseño'],
      },
      pat: {
        role: 'Fundador técnico',
        status: 'Lanzado en agosto de 2026',
        lead: 'Planear un viaje por la Patagonia implica juntar guías de senderos, mapas de pueblos y alojamientos repartidos en decenas de pestañas.',
        contribution: 'Diseñé y construí un solo lugar para explorar un destino, comparar senderos cercanos y encontrar alojamiento. Lideré el producto desde la idea hasta el lanzamiento.',
        alt: 'Plan Patagonia, planificador de viajes para explorar destinos y senderos',
        links: ['Visitar Plan Patagonia'],
      },
      kafka: {
        role: 'Creador · Código abierto',
        lead: 'Los servicios en Go que usan Kafka suelen duplicar el código de conexiones, reintentos y manejo de errores. Cada copia puede comportarse un poco distinto.',
        contribution: 'Construí un SDK compartido que, por defecto, espera a que todas las réplicas sincronizadas confirmen cada escritura. Cada equipo puede cambiar ese ajuste por servicio.',
        links: ['GitHub'],
      },
    },
    kafka: {
      label: 'Diagrama: un servicio en Go llama a go-kafka-sdk, que reintenta y escribe en tres brokers de Kafka. La escritura solo cuenta cuando todas las réplicas sincronizadas la confirman. Cada servicio puede cambiar ese ajuste.',
      delivered: 'entregado · 3/3 réplicas',
      retries: 'con reintentos',
      override: 'override de acks',
      config: 'config del servicio',
      acked: 'acks=all · cada réplica sincronizada',
    },
  },

  depth: {
    title: 'Los problemas cruzan capas.',
    titleEm: 'Yo también.',
    pause: 'Pausar diagramas',
    play: 'Reanudar diagramas',
    layers: [
      { title: 'Producto', description: 'Convierto un brief difuso en un prototipo para que el equipo pruebe primero la hipótesis con más riesgo.' },
      { title: 'Ingeniería', description: 'Construyo la interfaz, las APIs y el modelo de datos, y los conecto con los flujos de IA detrás del producto.' },
      { title: 'Plataforma', description: 'Convierto el trabajo repetitivo en herramientas para que los ingenieros ejecuten, validen y desplieguen cambios por su cuenta.' },
      { title: 'Operaciones', description: 'Rastreo peticiones lentas, controlo los costos de la nube y limito a qué puede acceder cada servicio.' },
    ],
    canvas: {
      agent: 'agente',
      data: 'datos',
      dataModel: 'esquema',
      live: 'en vivo',
      automate: 'automatizar',
      validate: 'validar',
      ship: 'desplegar',
    },
  },

  stack: {
    title: 'Con qué construyo.',
    label: 'Diagrama de las herramientas que uso, de la interfaz a la API, IA y datos, con pruebas, observabilidad e infraestructura debajo.',
    legend: { core: 'uso diario', also: 'también en producción', gate: 'prueba en cada paso' },
  },

  leverage: {
    title: 'Generar opciones ya es fácil.',
    titleEm: 'El trabajo es elegir.',
    captions: [
      { title: 'Ideas desordenadas', say: 'La IA abarata las opciones. Ideas, borradores y prototipos por todas partes.' },
      { title: 'Criterio', say: 'Aclaro el problema y tomo las decisiones de producto.' },
      { title: 'Ejecución', say: 'Un solo camino, construido y lanzado. Me encargo de principio a fin.' },
      { title: 'Resultados de negocio', say: 'Está hecho cuando un número se mueve.' },
    ],
  },

  writing: {
    title: 'Ensayos.',
    intro: 'Lo que aprendí al crear herramientas de IA y decidir cuándo vale la pena usarlas.',
    minutes: '{n} min de lectura',
    draft: 'En borrador',
    draftNote: 'Texto en proceso.',
  },

  essay: {
    essays: 'Ensayos',
    essay: 'Ensayo',
    by: 'Por Matt P. S.',
    previous: 'Ensayo anterior',
    next: 'Siguiente ensayo',
    backTo: 'Volver a',
    all: 'Todos los ensayos',
    readIn: 'Leer en',
    codeLanguage: 'Lenguaje del código',
  },

  personal: {
    title: 'Lejos',
    titleEm: 'del teclado.',
    text: [
      'Paso el tiempo entre arte, entrenamiento y naturaleza (y un buen café recién molido). A veces paso horas subiendo una montaña y después horas bajándola.',
      'Soy gaucho, nacido en la frontera entre Brasil y Argentina. Es difícil superar un mate, y una costela o un matambre a la leña.',
      'Viví en Porto Alegre y después en la costa brasileña. Ahora estoy en Vancouver, cerca del mar y de la montaña.',
    ],
    photos: {
      fitzRoy: { place: 'Fitz Roy, Patagonia', alt: 'Matt de pie sobre unas rocas frente al Fitz Roy y un lago turquesa' },
      horse: { place: 'El Calafate, Argentina', alt: 'Matt a caballo en la estepa seca cerca de El Calafate' },
      theatre: { place: 'The Orpheum, Vancouver', alt: 'Matt apoyado en una balaustrada de piedra en el teatro Orpheum' },
    },
    routeLabel: 'Lugares donde viví, en orden',
    route: ['Frontera Brasil–Argentina', 'Porto Alegre', 'Costa brasileña', 'Vancouver, BC'],
  },

  contact: {
    ask: '¿Tienes algo que construir?',
    talk: 'Hablemos.',
    lead: 'Cuéntame qué estás construyendo, dónde estás bloqueado y qué necesitas de tu próxima contratación.',
    bookIntro: 'Reserva una llamada inicial',
    copy: 'Copiar',
    copied: 'Copiado',
    emailCopied: 'Correo copiado',
    note: '30 minutos, sin preparación.',
    fit: 'Encaje',
    bestFit: 'Ideal para',
    bestFitItems: [
      'Startups y empresas consolidadas',
      'Ingeniería enfocada en producto',
      'Productos con IA',
      'Flujos de negocio complejos',
      'De 0 a 1, y productos que escalan',
    ],
    openTo: 'Abierto a',
    openToItems: ['Puestos de ingeniero fundador', 'Puestos de ingeniero de producto', 'Puestos de ingeniero full-stack y de IA'],
    speaks: 'Idiomas',
    speaksValue: 'Inglés, español, portugués',
    footer: 'Pie de página',
    basedIn: 'Con base en',
    city: 'Vancouver',
    localTime: 'hora local',
    elsewhere: 'En otros sitios',
    resume: 'CV (PDF)',
    colophon: 'Colofón',
    setIn: 'Compuesto en Helvetica Neue.',
    byHand: 'Diseñado y construido a mano.',
    backToTop: 'Volver arriba',
  },
};

export default es;
