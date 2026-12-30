export type Product = {
  id: number;
  slug: string;
  title: string;
  price: number; // MXN
  category: string;
  image: string;
  idealPara: string;
  incluye: string;
  modalidad: string;
  duracion: string;
  resumen: string;
};

export const products: Record<"es" | "en", Product[]> = {
  es: [
    {
      id: 1,
      slug: "preparacion-inicial",
      title: "Preparación Inicial",
      price: 320,
      category: "Bases",
      image:
        "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=1200&auto=format&fit=crop",
      idealPara: "Profesionales que inician su plan de desarrollo corporativo.",
      incluye: "DIAGNÓSTICO INICIAL, RUTA DE APRENDIZAJE Y GUÍA DE ARRANQUE.",
      modalidad: "100% digital con plataforma de recursos.",
      duracion: "120 minutos.",
      resumen:
        "Sesión inicial para definir prioridades, identificar oportunidades de mejora y trazar una ruta práctica de crecimiento.",
    },
    {
      id: 2,
      slug: "planeacion-estrategica",
      title: "Planeación Estratégica",
      price: 590,
      category: "Visión Estratégica",
      image:
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1200&auto=format&fit=crop",
      idealPara:
        "Líderes enfocados en alinear propósito, metas y ejecución operativa.",
      incluye: "MODELOS DE PLANEACIÓN, OKRs Y TABLERO DE INDICADORES.",
      modalidad: "Virtual con sesiones en vivo y formatos de trabajo.",
      duracion: "4 horas efectivas.",
      resumen:
        "Construye una hoja de ruta clara que conecte la visión de negocio con indicadores medibles en tu equipo.",
    },
    {
      id: 3,
      slug: "desarrollo-y-organizacion",
      title: "Desarrollo y Organización",
      price: 700,
      category: "Administración",
      image:
        "https://images.unsplash.com/photo-1606761568499-5ddd45e43b32?q=80&w=1200&auto=format&fit=crop",
      idealPara:
        "Responsables de estructurar equipos y sistemas de alto desempeño.",
      incluye: "DISEÑO ORGANIZACIONAL, ROLES, PROCESOS Y CULTURA.",
      modalidad: "Online interactivo con análisis de casos.",
      duracion: "5 horas de inmersión.",
      resumen:
        "Aplica prácticas efectivas para ordenar roles, clarificar flujos de trabajo y consolidar una cultura orientada a resultados.",
    },
    {
      id: 4,
      slug: "curso-de-innovacion-y-creatividad-empresarial",
      title: "Curso de Innovación y Creatividad Empresarial",
      price: 1200,
      category: "Innovación",
      image: "/images/catalogo/04-innovacion.jpg",
      idealPara:
        "Equipos listos para diseñar soluciones y propuestas de alto valor.",
      incluye: "DESIGN THINKING, IDEACIÓN Y PROTOTIPADO RÁPIDO.",
      modalidad: "Sesiones digitales con dinámicas de co-creación.",
      duracion: "6 horas.",
      resumen:
        "Activa el pensamiento creativo de tu organización con metodologías ágiles centradas en retos reales del mercado.",
    },
    {
      id: 5,
      slug: "curso-de-estrategias-de-negocios-modulo-basico",
      title: "Curso de Estrategias de Negocios Módulo Básico",
      price: 1500,
      category: "Visión Estratégica",
      image: "/images/catalogo/05-estrategia-basico.jpg",
      idealPara:
        "Emprendedores y gerentes que necesitan fundamentos estratégicos firmes.",
      incluye: "MODELO DE NEGOCIO, ANÁLISIS DE MERCADO Y VENTAJA COMPETITIVA.",
      modalidad: "Sesiones en línea con recursos descargables.",
      duracion: "6 horas.",
      resumen:
        "Domina las bases del análisis estratégico para tomar decisiones comerciales sólidas y sostenibles.",
    },
    {
      id: 6,
      slug: "taller-de-comunicacion-efectiva-en-equipos-de-trabajo",
      title: "Taller de Comunicación Efectiva en Equipos de Trabajo",
      price: 1800,
      category: "Competencias",
      image: "/images/catalogo/06-comunicacion.jpg",
      idealPara:
        "Equipos operativos que buscan coordinarse con claridad y confianza.",
      incluye: "ESCUCHA ACTIVA, FEEDBACK Y COMUNICACIÓN ASERTIVA.",
      modalidad: "Taller digital con prácticas en tiempo real.",
      duracion: "6 horas.",
      resumen:
        "Optimiza los canales de comunicación interna para reducir fricciones y acelerar el cumplimiento de metas.",
    },
    {
      id: 7,
      slug: "taller-de-manejo-de-equipos-multidisciplinarios",
      title: "Taller de Manejo de Equipos Multidisciplinarios",
      price: 1980,
      category: "Dirección",
      image: "/images/catalogo/07-multidisciplinarios.jpg",
      idealPara:
        "Líderes de proyecto que coordinan áreas y perfiles diversos.",
      incluye: "COORDINACIÓN, ROLES, CONFLICTOS Y ALINEACIÓN DE METAS.",
      modalidad: "Aula en línea apoyada en casos prácticos.",
      duracion: "7 horas.",
      resumen:
        "Convierte la diversidad técnica y funcional de tu equipo en una ventaja competitiva concreta.",
    },
    {
      id: 8,
      slug: "curso-de-gestion-de-recursos-humanos-nivel-basico",
      title: "Curso de Gestión de Recursos Humanos – Nivel Básico",
      price: 2100,
      category: "Talento Humano",
      image: "/images/catalogo/08-rrhh.jpg",
      idealPara:
        "Especialistas que inician en la gestión y desarrollo de talento.",
      incluye: "ATRACCIÓN, DESARROLLO, EVALUACIÓN Y CLIMA LABORAL.",
      modalidad: "Plataforma en línea con formatos descargables.",
      duracion: "8 horas completas.",
      resumen:
        "Aprende a atraer, desarrollar y fidelizar talento creando entornos laborales productivos y saludables.",
    },
    {
      id: 9,
      slug: "curso-de-marketing-digital-para-negocios",
      title: "Curso de Marketing Digital para Negocios",
      price: 2500,
      category: "Comercialización",
      image: "/images/catalogo/09-marketing-digital.jpg",
      idealPara:
        "Empresas decididas a fortalecer su presencia y captación digital.",
      incluye: "ESTRATEGIA, CONTENIDOS, EMBUDOS Y MÉTRICAS.",
      modalidad: "Virtual con análisis de casos aplicados.",
      duracion: "8 horas.",
      resumen:
        "Diseña un plan digital enfocado en atraer prospectos calificados, generar confianza y medir el retorno real.",
    },
    {
      id: 10,
      slug: "curso-de-gestion-del-cambio-organizacional",
      title: "Curso de Gestión del Cambio Organizacional",
      price: 2800,
      category: "Administración",
      image: "/images/catalogo/10-gestion-cambio.jpg",
      idealPara:
        "Líderes que conducen procesos de evolución o adopción tecnológica.",
      incluye: "MODELOS DE CAMBIO, COMUNICACIÓN Y ADOPCIÓN.",
      modalidad: "Sesiones virtuales con tutoría especializada.",
      duracion: "8 horas.",
      resumen:
        "Gestiona transiciones organizacionales con método, reduciendo la resistencia y acelerando la adopción.",
    },
    {
      id: 11,
      slug: "curso-de-finanzas-para-no-financieros",
      title: "Curso de Finanzas para No Financieros",
      price: 3200,
      category: "Finanzas",
      image: "/images/catalogo/11-finanzas.jpg",
      idealPara:
        "Mandos y líderes con impacto en la rentabilidad del negocio.",
      incluye: "ESTADOS FINANCIEROS, FLUJO DE EFECTIVO Y PRESUPUESTO.",
      modalidad: "Módulos virtuales con ejercicios financieros prácticos.",
      duracion: "8 horas.",
      resumen:
        "Interpreta indicadores clave para tomar mejores decisiones de inversión y gasto sin requerir perfil contable.",
    },
    {
      id: 12,
      slug: "curso-de-liderazgo-para-mandos-medios",
      title: "Curso de Liderazgo para Mandos Medios",
      price: 3450,
      category: "Dirección",
      image: "/images/catalogo/12-liderazgo.jpg",
      idealPara:
        "Coordinadores y jefaturas en crecimiento directivo.",
      incluye:
        "ESTILOS DE LIDERAZGO, MOTIVACIÓN DE EQUIPOS Y TOMA DE DECISIONES.",
      modalidad: "Sesiones en vivo con guías y herramientas de apoyo.",
      duracion: "8 horas.",
      resumen:
        "Fortalece un liderazgo claro y efectivo para motivar, alinear y multiplicar el rendimiento de tu equipo.",
    },
    {
      id: 13,
      slug: "diplomado-en-estrategias-de-negocios-nivel-intermedio",
      title: "Diplomado en Estrategias de Negocios – Nivel Intermedio",
      price: 8400,
      category: "Certificación",
      image: "/images/catalogo/13-diplomado.jpg",
      idealPara:
        "Profesionales que buscan una formación estratégica integral.",
      incluye: "ESTRATEGIA, FINANZAS, LIDERAZGO Y EJECUCIÓN APLICADA.",
      modalidad: "Programa virtual extenso con asesoría de proyecto.",
      duracion: "40 horas intensivas.",
      resumen:
        "Un programa completo que integra dirección, análisis financiero y ejecución operativa para acelerar tu carrera.",
    },
  ],
  en: [
    {
      id: 1,
      slug: "preparacion-inicial",
      title: "Initial Preparation",
      price: 320,
      category: "Foundations",
      image:
        "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=1200&auto=format&fit=crop",
      idealPara: "Professionals launching their corporate growth plan.",
      incluye: "INITIAL DIAGNOSIS, LEARNING PATH AND KICK-OFF GUIDE.",
      modalidad: "100% digital with resource platform.",
      duracion: "120 minutes.",
      resumen:
        "Kick-off session to clarify priorities, spot growth opportunities, and structure a practical learning plan.",
    },
    {
      id: 2,
      slug: "planeacion-estrategica",
      title: "Strategic Planning",
      price: 590,
      category: "Strategic Vision",
      image:
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1200&auto=format&fit=crop",
      idealPara:
        "Leaders focused on aligning purpose, goals, and execution.",
      incluye: "PLANNING MODELS, OKRs AND INDICATOR DASHBOARD.",
      modalidad: "Virtual with live sessions and working templates.",
      duracion: "4 effective hours.",
      resumen:
        "Build a clear roadmap connecting business vision with measurable team metrics.",
    },
    {
      id: 3,
      slug: "desarrollo-y-organizacion",
      title: "Development and Organization",
      price: 700,
      category: "Management",
      image:
        "https://images.unsplash.com/photo-1606761568499-5ddd45e43b32?q=80&w=1200&auto=format&fit=crop",
      idealPara:
        "Managers structuring high-performance teams and systems.",
      incluye: "ORGANIZATIONAL DESIGN, ROLES, PROCESSES AND CULTURE.",
      modalidad: "Interactive online with case analysis.",
      duracion: "5 hours of immersion.",
      resumen:
        "Apply proven practices to clarify roles, streamline workflows, and build a results-focused culture.",
    },
    {
      id: 4,
      slug: "curso-de-innovacion-y-creatividad-empresarial",
      title: "Business Innovation and Creativity Course",
      price: 1200,
      category: "Innovation",
      image: "/images/catalogo/04-innovacion.jpg",
      idealPara: "Teams ready to design high-value solutions.",
      incluye: "DESIGN THINKING, IDEATION AND RAPID PROTOTYPING.",
      modalidad: "Digital sessions with co-creation dynamics.",
      duracion: "6 hours.",
      resumen:
        "Activate creative thinking through agile methodologies built around real market challenges.",
    },
    {
      id: 5,
      slug: "curso-de-estrategias-de-negocios-modulo-basico",
      title: "Business Strategies Course Basic Module",
      price: 1500,
      category: "Strategic Vision",
      image: "/images/catalogo/05-estrategia-basico.jpg",
      idealPara: "Founders and managers building solid strategic foundations.",
      incluye: "BUSINESS MODEL, MARKET ANALYSIS AND COMPETITIVE ADVANTAGE.",
      modalidad: "Online sessions with downloadable resources.",
      duracion: "6 hours.",
      resumen:
        "Master core strategic frameworks to make sound, sustainable business decisions.",
    },
    {
      id: 6,
      slug: "taller-de-comunicacion-efectiva-en-equipos-de-trabajo",
      title: "Effective Communication in Work Teams Workshop",
      price: 1800,
      category: "Skills",
      image: "/images/catalogo/06-comunicacion.jpg",
      idealPara: "Operational teams seeking clearer coordination.",
      incluye: "ACTIVE LISTENING, FEEDBACK AND ASSERTIVE COMMUNICATION.",
      modalidad: "Digital workshop with live exercises.",
      duracion: "6 hours.",
      resumen:
        "Strengthen internal dialogue to reduce friction and accelerate shared goals.",
    },
    {
      id: 7,
      slug: "taller-de-manejo-de-equipos-multidisciplinarios",
      title: "Multidisciplinary Team Management Workshop",
      price: 1980,
      category: "Leadership",
      image: "/images/catalogo/07-multidisciplinarios.jpg",
      idealPara: "Project leaders coordinating diverse areas and profiles.",
      incluye: "COORDINATION, ROLES, CONFLICTS AND GOAL ALIGNMENT.",
      modalidad: "Online classroom backed by practical cases.",
      duracion: "7 hours.",
      resumen:
        "Turn technical and functional diversity into a concrete competitive advantage.",
    },
    {
      id: 8,
      slug: "curso-de-gestion-de-recursos-humanos-nivel-basico",
      title: "Human Resources Management Course – Basic Level",
      price: 2100,
      category: "Human Talent",
      image: "/images/catalogo/08-rrhh.jpg",
      idealPara: "Specialists starting out in talent management.",
      incluye: "ATTRACTION, DEVELOPMENT, EVALUATION AND WORK CLIMATE.",
      modalidad: "Online platform with downloadable templates.",
      duracion: "8 full hours.",
      resumen:
        "Learn to attract, develop, and retain talent in healthy, productive environments.",
    },
    {
      id: 9,
      slug: "curso-de-marketing-digital-para-negocios",
      title: "Digital Marketing for Business Course",
      price: 2500,
      category: "Growth",
      image: "/images/catalogo/09-marketing-digital.jpg",
      idealPara: "Companies strengthening their digital presence and acquisition.",
      incluye: "STRATEGY, CONTENT, FUNNELS AND METRICS.",
      modalidad: "Virtual with applied case studies.",
      duracion: "8 hours.",
      resumen:
        "Build a digital plan designed to attract qualified leads and measure real ROI.",
    },
    {
      id: 10,
      slug: "curso-de-gestion-del-cambio-organizacional",
      title: "Organizational Change Management Course",
      price: 2800,
      category: "Management",
      image: "/images/catalogo/10-gestion-cambio.jpg",
      idealPara: "Leaders driving transformation or tech adoption.",
      incluye: "CHANGE MODELS, COMMUNICATION AND ADOPTION.",
      modalidad: "Virtual sessions with expert mentoring.",
      duracion: "8 hours.",
      resumen:
        "Lead organizational transitions methodically while accelerating team adoption.",
    },
    {
      id: 11,
      slug: "curso-de-finanzas-para-no-financieros",
      title: "Finance for Non-Financial Professionals Course",
      price: 3200,
      category: "Finance",
      image: "/images/catalogo/11-finanzas.jpg",
      idealPara: "Managers influencing business profitability.",
      incluye: "FINANCIAL STATEMENTS, CASH FLOW AND BUDGET.",
      modalidad: "Virtual modules with practical financial exercises.",
      duracion: "8 hours.",
      resumen:
        "Interpret key financial indicators to make better decisions without an accounting background.",
    },
    {
      id: 12,
      slug: "curso-de-liderazgo-para-mandos-medios",
      title: "Leadership for Middle Management Course",
      price: 3450,
      category: "Leadership",
      image: "/images/catalogo/12-liderazgo.jpg",
      idealPara: "Coordinators and managers stepping into broader leadership.",
      incluye: "LEADERSHIP STYLES, TEAM MOTIVATION AND DECISION MAKING.",
      modalidad: "Live virtual sessions with practical guides.",
      duracion: "8 hours.",
      resumen:
        "Build clear, effective leadership to align, motivate, and elevate team performance.",
    },
    {
      id: 13,
      slug: "diplomado-en-estrategias-de-negocios-nivel-intermedio",
      title: "Business Strategies Diploma – Intermediate Level",
      price: 8400,
      category: "Certification",
      image: "/images/catalogo/13-diplomado.jpg",
      idealPara: "Professionals seeking comprehensive strategic training.",
      incluye: "STRATEGY, FINANCE, LEADERSHIP AND APPLIED EXECUTION.",
      modalidad: "Extensive virtual program with project mentoring.",
      duracion: "40 intensive hours.",
      resumen:
        "A complete program combining direction, financial analysis, and operational execution.",
    },
  ],
};

export function getProduct(
  slug: string,
  lang: "es" | "en",
): Product | undefined {
  return products[lang].find((p) => p.slug === slug);
}

export const IVA_RATE = 0.16;

export function formatMXN(value: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
    .format(value)
    .replace("$", "MXN$");
}