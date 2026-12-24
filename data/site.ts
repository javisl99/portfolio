import type { AiImpactMetric, CopyCard, HighlightPill, SkillCategory } from "@/data/types";
import { getCvFilePath } from "@/lib/cv";
import type { Locale } from "@/lib/i18n";

export const siteSettings = {
  name: "Javier Sánchez Lancha",
  schemaRole: "Backend Software Engineer",
  email: "javier.sanchez.lancha99@gmail.com",
  linkedin: "https://www.linkedin.com/in/javiersanchezlancha",
  github: "https://github.com/javisl99",
  siteUrl: "https://javiersanchezlancha.com",
  location: {
    es: "Sevilla, España",
    en: "Seville, Spain",
  },
};

export const pageSlugs = {
  home: "",
  experience: "/experience",
  projects: "/projects",
  about: "/about",
  contact: "/contact",
} as const;

type MetadataEntry = {
  title: string;
  description: string;
  keywords: string[];
};

type SiteLocaleCopy = {
  localeName: string;
  languageSwitch: string;
  roleLabel: string;
  navigation: Array<{ href: (typeof pageSlugs)[keyof typeof pageSlugs]; label: string }>;
  metadata: {
    defaultTitle: string;
    defaultDescription: string;
    keywords: string[];
    pages: Record<Exclude<keyof typeof pageSlugs, "home"> | "projectDetail", MetadataEntry>;
  };
  ctas: {
    resume: string;
    email: string;
    linkedin: string;
    contact: string;
    experience: string;
    projects: string;
    about: string;
  };
  home: {
    hero: {
      eyebrow: string;
      title: string;
      summary: string;
      proof: string;
      highlights: HighlightPill[];
      supportLinks: Array<{ href: string; label: string; external?: boolean }>;
    };
    strengths: { eyebrow: string; title: string; description: string; items: CopyCard[] };
    career: { eyebrow: string; title: string; description: string };
    value: { eyebrow: string; title: string; description: string; items: CopyCard[] };
    projects: { eyebrow: string; title: string; description: string };
    ai: {
      eyebrow: string;
      title: string;
      description: string;
      context: string;
      metricsNote: string;
      note: string;
      items: CopyCard[];
      metrics: AiImpactMetric[];
    };
    skills: { eyebrow: string; title: string; description: string; categories: SkillCategory[] };
    contact: {
      eyebrow: string;
      title: string;
      description: string;
      fitTitle: string;
      fitBullets: string[];
    };
  };
  pages: {
    experience: {
      eyebrow: string;
      title: string;
      intro: string;
      scanTitle: string;
      scanBody: string;
      scanBullets: string[];
      valueEyebrow: string;
      valueTitle: string;
      valueDescription: string;
      valueItems: CopyCard[];
    };
    projects: {
      eyebrow: string;
      title: string;
      intro: string;
      scanTitle: string;
      scanBody: string;
      scanBullets: string[];
    };
    about: {
      eyebrow: string;
      title: string;
      intro: string;
      summaryTitle: string;
      summaryBody: string;
      principlesTitle: string;
      principlesIntro: string;
      principlesItems: CopyCard[];
      focusTitle: string;
      focusBody: string;
      trajectoryTitle: string;
      trajectoryIntro: string;
      trajectoryItems: CopyCard[];
      valueTitle: string;
      valueIntro: string;
      valueItems: string[];
      learningTitle: string;
      learningIntro: string;
      learningItems: CopyCard[];
      outsideTitle: string;
      outsideBody: string;
      outsideSecondaryBody?: string;
      technicalTitle: string;
      technicalIntro: string;
      ctaTitle: string;
      ctaBody: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      intro: string;
      fitIntro: string;
      fitTitle: string;
      fitBullets: string[];
      channelsTitle: string;
      channelsItems: Array<{ label: string; value: string; href?: string }>;
      locationTitle: string;
      locationBody: string;
      secondaryLinksTitle: string;
    };
  };
  footer: {
    note: string;
    availability: string;
    builtWith: string;
  };
};

export const siteCopy: Record<Locale, SiteLocaleCopy> = {
  es: {
    localeName: "Español",
    languageSwitch: "Ver en inglés",
    roleLabel: "Backend Software Engineer",
    navigation: [
      { href: pageSlugs.home, label: "Inicio" },
      { href: pageSlugs.experience, label: "Experiencia" },
      { href: pageSlugs.projects, label: "Proyectos" },
      { href: pageSlugs.about, label: "Sobre mí" },
      { href: pageSlugs.contact, label: "Contacto" },
    ],
    metadata: {
      defaultTitle: "Javier Sánchez Lancha | Backend Software Engineer · Java & Spring",
      defaultDescription:
        "Javier Sánchez Lancha es Backend Software Engineer especializado en Java y Spring, con experiencia en SAP Commerce Cloud, APIs e integraciones.",
      keywords: [
        "Backend Software Engineer",
        "Java Backend Developer",
        "Spring Developer",
        "SAP Commerce Cloud",
        "Java",
        "Spring Framework",
        "Spring MVC",
        "REST APIs",
        "SQL",
        "Integraciones",
        "Backend de producción",
        "E-commerce B2B",
      ],
      pages: {
        experience: {
          title: "Experiencia | Javier Sánchez Lancha",
          description:
            "Trayectoria profesional como Backend Software Engineer trabajando con Java, Spring, SAP Commerce Cloud, APIs REST, SQL, integraciones y soporte productivo.",
          keywords: [
            "Backend Software Engineer experience",
            "Java Spring experience",
            "SAP Commerce Cloud backend",
            "Enterprise platform engineering",
          ],
        },
        projects: {
          title: "Proyectos | Javier Sánchez Lancha",
          description:
            "Casos backend con Java, Spring y SAP Commerce Cloud sobre procesamiento por lotes, integraciones, comercio B2B y diagnóstico de incidencias.",
          keywords: [
            "Java backend projects",
            "Enterprise platforms portfolio",
            "E-commerce platforms case studies",
            "SAP Commerce Cloud projects",
          ],
        },
        about: {
          title: "Sobre mí | Javier Sánchez Lancha",
          description:
            "Conoce cómo he construido mi perfil como Backend Engineer, orientado a sistemas en producción, integraciones, lógica de negocio y colaboración con equipos técnicos y funcionales.",
          keywords: [
            "Backend engineering profile",
            "Java backend profile",
            "Java Spring software engineering",
            "Backend engineer for business platforms",
          ],
        },
        contact: {
          title: "Contacto | Javier Sánchez Lancha",
          description:
            "Contacta con Javier Sánchez Lancha para oportunidades Backend Software Engineer o Java Backend Developer centradas en Java, Spring, APIs, SQL, SAP Commerce Cloud e integraciones.",
          keywords: [
            "Backend Software Engineer contact",
            "Java Backend Developer contact",
            "Spring Developer contact",
            "Enterprise platform engineer recruiter",
          ],
        },
        projectDetail: {
          title: "Detalle de proyecto | Javier Sánchez Lancha",
          description:
            "Caso real explicado desde el contexto, el problema, la solución técnica, el stack y lo que demuestra sobre mi perfil backend.",
          keywords: [
            "Software engineering case study",
            "Enterprise platform project",
            "Java backend case study",
            "SAP Commerce Cloud case study",
          ],
        },
      },
    },
    ctas: {
      resume: "Descargar CV",
      email: "Enviar email",
      linkedin: "Abrir LinkedIn",
      contact: "Contactar",
      experience: "Ver experiencia",
      projects: "Ver proyectos",
      about: "Sobre mí",
    },
    home: {
      hero: {
        eyebrow: "Backend Software Engineer",
        title: "Backend Software Engineer",
        summary:
          "Soy Backend Software Engineer especializado en Java y Spring, con experiencia en SAP Commerce Cloud y plataformas en producción.",
        proof:
          "Diseño servicios, APIs REST e integraciones SOAP. Trabajo con SQL, procesamiento por lotes y diagnóstico de incidencias.",
        highlights: [
          {
            label: { es: "Más de 4 años", en: "4+ years experience" },
            shortLabel: { es: "Más de 4 años", en: "4+ years experience" },
          },
          {
            label: { es: "Java Backend", en: "Java Backend" },
            shortLabel: { es: "Java Backend", en: "Java Backend" },
          },
          {
            label: { es: "Soporte productivo", en: "Production support" },
            shortLabel: { es: "Soporte productivo", en: "Production support" },
          },
          {
            label: { es: "SAP Commerce Cloud", en: "SAP Commerce Cloud" },
            shortLabel: { es: "SAP Commerce Cloud", en: "SAP Commerce Cloud" },
          },
        ],
        supportLinks: [
          { href: "/experience", label: "Ver experiencia" },
          { href: "/contact", label: "Contactar" },
          { href: getCvFilePath("es"), label: "Descargar CV", external: true },
        ],
      },
      strengths: {
        eyebrow: "Fortalezas clave",
        title: "Señales rápidas de encaje backend",
        description:
          "Una lectura corta para decidir si merece la pena entrar en experiencia y proyectos.",
        items: [
          {
            title: { es: "Java, Spring y SQL", en: "Java, Spring, and SQL" },
            body: {
              es: "Trabajo backend sobre servicios, APIs REST, modelos de datos, consultas y lógica de negocio.",
              en: "Backend work across services, REST APIs, data models, queries, and business logic.",
            },
          },
          {
            title: { es: "SAP Commerce Cloud", en: "SAP Commerce Cloud" },
            body: {
              es: "Especialización práctica en commerce, Backoffice, FlexibleSearch, jobs, interceptors y validators.",
              en: "Practical specialization across commerce, Backoffice, FlexibleSearch, jobs, interceptors, and validators.",
            },
          },
          {
            title: { es: "Producción e incidencias", en: "Production and incidents" },
            body: {
              es: "Acostumbrado a analizar causas, validar hipótesis y coordinar cambios con QA, negocio y cliente.",
              en: "Used to analyzing causes, validating hypotheses, and coordinating changes with QA, business teams, and clients.",
            },
          },
          {
            title: { es: "Integraciones", en: "Integrations" },
            body: {
              es: "Experiencia conectando sistemas, flujos de e-commerce y necesidades funcionales sin perder estabilidad.",
              en: "Experience connecting systems, commerce flows, and functional needs without losing stability.",
            },
          },
        ],
      },
      career: {
        eyebrow: "Experiencia",
        title: "Trayectoria backend sobre sistemas reales",
        description:
          "De una base en SAP y B2B a un perfil backend más sólido en Java, Spring y plataformas donde cada cambio tiene contexto funcional.",
      },
      value: {
        eyebrow: "Valor profesional",
        title: "Lo que mejor representa mi valor",
        description: "Una síntesis breve del tipo de trabajo donde más aporto como backend.",
        items: [
          {
            title: { es: "Trabajo en producción", en: "Production work" },
            body: {
              es: "Me interesa que el backend funcione bien cuando hay datos, integraciones, incidencias y usuarios dependiendo del sistema.",
              en: "I care about backend work that holds up when there is data, integrations, incidents, and users depending on the system.",
            },
          },
          {
            title: { es: "Colaboración operativa", en: "Operational collaboration" },
            body: {
              es: "Trabajo bien cerca de QA, negocio y cliente para convertir dudas funcionales en decisiones técnicas accionables.",
              en: "I work well with QA, business teams, and clients to turn functional uncertainty into actionable technical decisions.",
            },
          },
          {
            title: { es: "Ejecución con criterio", en: "Practical execution" },
            body: {
              es: "Priorizo entender el estándar, aislar el problema y entregar cambios que el equipo pueda mantener.",
              en: "I focus on understanding the standard, isolating the problem, and delivering changes the team can maintain.",
            },
          },
          {
            title: { es: "IA como apoyo técnico", en: "AI for technical work" },
            body: {
              es: "La uso para acelerar lectura, documentación y primeras hipótesis, manteniendo siempre la revisión técnica final.",
              en: "I use it to speed up reading, documentation, and early hypotheses while keeping final technical review with me.",
            },
          },
        ],
      },
      projects: {
        eyebrow: "Casos destacados",
        title: "Casos concretos de backend",
        description:
          "Tres casos para entender el problema, la decisión técnica y el impacto de cada intervención.",
      },
      ai: {
        eyebrow: "IA aplicada al trabajo técnico",
        title: "IA como apoyo al análisis técnico",
        description: "Uso IA para análisis técnico, depuración, contraste de hipótesis y preparación de soluciones. Asumo las decisiones técnicas, la implementación y la validación funcional manual previa a QA.",
        context: "La comparación utiliza tareas de complejidad comparable y el ratio entre esfuerzo registrado y estimado.",
        metricsNote: "Comparación observacional de 12 tareas de enero y 36 del 1 de marzo al 20 de noviembre de 2026. La diferencia relativa es aproximadamente 29,4 % y no demuestra un efecto causal sobre la productividad.",
        note: "Las decisiones técnicas, la implementación y la validación funcional manual en local siguen bajo mi responsabilidad.",
        items: [
          {
            title: {
              es: "Dónde utilizo IA",
              en: "Where I use AI",
            },
            body: {
              es: "Análisis técnico\nDepuración\nContraste de hipótesis\nPreparación de soluciones",
              en: "Technical analysis\nDebugging\nTesting hypotheses\nPreparing solutions",
            },
          },
          {
            title: {
              es: "Qué valido personalmente",
              en: "What I validate myself",
            },
            body: {
              es: "Decisiones técnicas\nImplementación\nPruebas funcionales manuales en local\nEntrega al equipo funcional de QA",
              en: "Technical decisions\nImplementation\nManual functional checks locally\nHandoff to the functional QA team",
            },
          },
        ],
        metrics: [
          {
            title: {
              es: "Esfuerzo registrado / estimado",
              en: "Logged / estimated effort",
            },
            highlight: {
              es: "de reducción relativa observada del ratio",
              en: "observed relative reduction in the ratio",
            },
            beforeLabel: {
              es: "Enero de 2026",
              en: "January 2026",
            },
            beforeValue: 66.9,
            beforeCount: 12,
            afterLabel: {
              es: "1 de marzo – 20 de noviembre de 2026",
              en: "1 March – 20 November 2026",
            },
            afterValue: 47.2,
            afterCount: 36,
          },
        ],
      },
      skills: {
        eyebrow: "Áreas de trabajo",
        title: "Tecnologías y áreas de trabajo",
        description: "Experiencia profesional en backend y SAP Commerce, con herramientas y proyectos personales identificados por separado.",
        categories: [
          {
            title: {
              es: "Backend profesional",
              en: "Professional backend",
            },
            items: ["Java 17", "Spring Framework", "Spring MVC", "REST", "SOAP", "SQL"],
          },
          {
            title: {
              es: "SAP Commerce Cloud",
              en: "SAP Commerce Cloud",
            },
            items: ["SAP Commerce Cloud", "Backoffice", "FlexibleSearch", "CronJobs", "Solr", "ImpEx"],
          },
          {
            title: {
              es: "Herramientas",
              en: "Tools",
            },
            items: ["Git", "Docker", "Postman", "Kibana"],
          },
          {
            title: {
              es: "Proyecto personal",
              en: "Personal project",
            },
            items: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "RLS", "CI"],
          },
        ],
      },
      contact: {
        eyebrow: "Contacto",
        title: "Hablemos",
        description: "Email, LinkedIn y CV para valorar rápido si mi perfil encaja con tu equipo.",
        fitTitle: "Encaje especialmente bien en equipos que buscan",
        fitBullets: [
          "Backend/Java Developer con experiencia en APIs, integraciones y lógica de producto",
          "Perfil con experiencia en producción, incidencias y evolución backend de producto",
          "Capacidad para resolver problemas complejos colaborando con producto, QA, negocio y cliente",
        ],
      },
    },
    pages: {
      experience: {
        eyebrow: "Experiencia",
        title: "Trayectoria backend con Java y Spring",
        intro: "Mi experiencia abarca SAP ABAP, desarrollo backend sobre SAP Commerce y trabajo en una plataforma en producción.",
        scanTitle: "Lectura rápida",
        scanBody: "Cuatro etapas con responsabilidades y contextos distintos.",
        scanBullets: ["SAP ABAP y primera experiencia en SAP Commerce en Airbus.", "Java y Spring para workflows, APIs y datos sobre SAP Commerce.", "Procesamiento por lotes, integraciones y diagnóstico en BuildingCenter."],
        valueEyebrow: "Progresión",
        valueTitle: "Cómo ha evolucionado mi trabajo",
        valueDescription: "Cada etapa aporta un contexto concreto a mi experiencia backend.",
        valueItems: [
          {
            title: {
              es: "Base SAP",
              en: "SAP foundation",
            },
            body: {
              es: "Comencé con SAP ABAP y tareas iniciales de configuración de SAP Commerce en Airbus.",
              en: "I began with SAP ABAP and initial SAP Commerce configuration for Airbus.",
            },
          },
          {
            title: {
              es: "Backend de comercio",
              en: "Commerce backend",
            },
            body: {
              es: "Amplié workflows de precios y ofertas, APIs REST y modelos de datos en Stratesys.",
              en: "I extended pricing and offer workflows, REST APIs and data models at Stratesys.",
            },
          },
          {
            title: {
              es: "Construcción B2B",
              en: "B2B development",
            },
            body: {
              es: "En Claro Perú contribuí a una plataforma previa al lanzamiento y a la preparación de infraestructura.",
              en: "At Claro Perú I contributed to a pre-launch platform and infrastructure preparation.",
            },
          },
          {
            title: {
              es: "Plataforma en producción",
              en: "Production platform",
            },
            body: {
              es: "En BuildingCenter diseño servicios e integraciones e investigo incidencias con datos y logs.",
              en: "At BuildingCenter I design services and integrations and investigate incidents using data and logs.",
            },
          },
        ],
      },
      projects: {
        eyebrow: "Proyectos",
        title: "Casos de trabajo backend",
        intro: "Casos profesionales de BuildingCenter, Claro Perú y Airbus, junto con un prototipo personal de CRM.",
        scanTitle: "Qué mirar en cada caso",
        scanBody: "Cada caso presenta el contexto, el problema, la contribución técnica y el resultado disponible.",
        scanBullets: ["Contexto y estado del proyecto.", "Decisiones sobre datos, flujos e integraciones.", "Resultados demostrados y alcance de mi aportación."],
      },
      about: {
        eyebrow: "Sobre mí",
        title: "Ingeniero de software backend con Java y Spring",
        intro: "Tengo más de cuatro años de experiencia en software empresarial. Trabajo con Java, Spring y SAP Commerce Cloud en servicios, integraciones y diagnóstico de incidencias.",
        summaryTitle: "Forma de trabajo",
        summaryBody: "Antes de implementar reviso los flujos y los datos afectados. Valido manualmente los cambios en local antes de entregarlos a QA.",
        principlesTitle: "Cómo trabajo",
        principlesIntro: "Estos hábitos guían mi trabajo técnico.",
        principlesItems: [
          {
            title: {
              es: "Antes de implementar",
              en: "Before implementing",
            },
            body: {
              es: "Reviso el flujo, los datos afectados y el comportamiento estándar de la plataforma.",
              en: "I review the flow, affected data and standard platform behavior.",
            },
          },
          {
            title: {
              es: "Investigación de incidencias",
              en: "Incident investigation",
            },
            body: {
              es: "Contrasto síntomas e hipótesis con logs, Kibana, SQL y FlexibleSearch.",
              en: "I test symptoms and hypotheses against logs, Kibana, SQL and FlexibleSearch.",
            },
          },
          {
            title: {
              es: "Soluciones y validación",
              en: "Solutions and validation",
            },
            body: {
              es: "Diseño el cambio y compruebo manualmente su comportamiento funcional en local antes de entregarlo a QA.",
              en: "I design changes and manually check their functional behavior locally before handing them to QA.",
            },
          },
          {
            title: {
              es: "IA como apoyo",
              en: "AI support",
            },
            body: {
              es: "Uso IA para analizar, depurar y preparar opciones. Las decisiones y la implementación quedan bajo mi responsabilidad.",
              en: "I use AI for analysis, debugging and preparing options. I remain responsible for decisions and implementation.",
            },
          },
        ],
        focusTitle: "Enfoque profesional",
        focusBody: "Mi especialidad es el backend Java y Spring, con experiencia práctica en SAP Commerce Cloud.",
        trajectoryTitle: "Mi trayectoria",
        trajectoryIntro: "Pasé de SAP ABAP y una primera experiencia en SAP Commerce al desarrollo backend y la investigación de incidencias en producción.",
        trajectoryItems: [
          {
            title: {
              es: "SAP ABAP y Commerce",
              en: "SAP ABAP and Commerce",
            },
            body: {
              es: "En Airbus desarrollé lógica ABAP y configuré tipos, atributos y Backoffice durante mi primera etapa en SAP Commerce.",
              en: "At Airbus I developed ABAP logic and configured types, attributes and Backoffice in my initial SAP Commerce period.",
            },
          },
          {
            title: {
              es: "Java y Spring",
              en: "Java and Spring",
            },
            body: {
              es: "En Stratesys y Claro Perú trabajé en workflows, datos, APIs y funcionalidades de comercio.",
              en: "At Stratesys and Claro Perú I worked on workflows, data, APIs and commerce features.",
            },
          },
          {
            title: {
              es: "BuildingCenter",
              en: "BuildingCenter",
            },
            body: {
              es: "Actualmente diseño soluciones backend, desarrollo integraciones e investigo incidencias en una plataforma en producción.",
              en: "I currently design backend solutions, develop integrations and investigate incidents on a production platform.",
            },
          },
        ],
        valueTitle: "Áreas de experiencia",
        valueIntro: "Trabajo profesional en backend y plataformas de negocio.",
        valueItems: ["Java y Spring Framework", "APIs REST y SOAP", "SQL y modelado de datos", "Procesamiento por lotes", "Diagnóstico de incidencias", "Validación funcional manual"],
        learningTitle: "Cómo sigo aprendiendo",
        learningIntro: "Parto de problemas concretos, reviso evidencias y valido las soluciones.",
        learningItems: [
          {
            title: {
              es: "Investigación de incidencias",
              en: "Incident investigation",
            },
            body: {
              es: "Contrasto síntomas e hipótesis con logs, Kibana, SQL y FlexibleSearch.",
              en: "I test symptoms and hypotheses against logs, Kibana, SQL and FlexibleSearch.",
            },
          },
          {
            title: {
              es: "Soluciones y validación",
              en: "Solutions and validation",
            },
            body: {
              es: "Diseño el cambio y compruebo manualmente su comportamiento funcional en local antes de entregarlo a QA.",
              en: "I design changes and manually check their functional behavior locally before handing them to QA.",
            },
          },
          {
            title: {
              es: "IA como apoyo",
              en: "AI support",
            },
            body: {
              es: "Uso IA para analizar, depurar y preparar opciones. Las decisiones y la implementación quedan bajo mi responsabilidad.",
              en: "I use AI for analysis, debugging and preparing options. I remain responsible for decisions and implementation.",
            },
          },
        ],
        outsideTitle: "Proyecto personal",
        outsideBody: "Flecha Extreme es un prototipo colaborativo con Next.js, TypeScript, Supabase y PostgreSQL. Trabajé en el modelo contable, los triggers de pagos, las políticas RLS y las comprobaciones de CI.",
        outsideSecondaryBody: "La demo utiliza datos sintéticos. La escuela no llegó a utilizar el prototipo en su operativa.",
        technicalTitle: "Tecnologías de mi experiencia profesional",
        technicalIntro: "Java y Spring para backend, con SAP Commerce Cloud como especialización.",
        ctaTitle: "¿Hablamos de backend?",
        ctaBody: "Podemos hablar de Java, Spring, integraciones y oportunidades de producto.",
      },
      contact: {
          eyebrow: "Contacto",
          title: "Hablemos de backend, integraciones y producto",
          intro:
            "Abierto a oportunidades Backend Software Engineer y Java Backend Developer, especialmente en entornos con Java, Spring, APIs, SQL, SAP Commerce Cloud, integraciones y soporte productivo. Estoy disponible para oportunidades remotas desde España en empresas internacionales.",
          fitIntro: "Los entornos donde más experiencia práctica y valor suelo aportar.",
          fitTitle: "Oportunidades especialmente alineadas",
          fitBullets: [
            "Backend Java/Spring con experiencia en lógica de negocio, integraciones y APIs.",
            "Producción, incidencias y evolución funcional junto a QA, negocio y cliente.",
            "SAP Commerce Cloud como especialización en desarrollo backend de comercio.",
          ],
          channelsTitle: "Canales de contacto",
          channelsItems: [
            { label: "Email", value: siteSettings.email, href: `mailto:${siteSettings.email}` },
            { label: "LinkedIn", value: "linkedin.com/in/javiersanchezlancha", href: siteSettings.linkedin },
            { label: "CV", value: "Disponible para revisión inmediata", href: getCvFilePath("es") },
          ],
          locationTitle: "Ubicación y encaje",
          locationBody: "Sevilla, España\n\nJava · Spring · APIs REST\nBackend orientado a producto",
          secondaryLinksTitle: "Explorar más",
        },
    },
    footer: {
      note: "",
      availability:
        "Disponible para oportunidades donde la ingeniería backend, las integraciones y una entrega pragmática importen tanto como la tecnología.",
      builtWith: "Construido con Next.js, TypeScript y una mentalidad de ingeniería pragmática.",
    },
  },
  en: {
    localeName: "English",
    languageSwitch: "View in Spanish",
    roleLabel: "Backend Software Engineer",
    navigation: [
      { href: pageSlugs.home, label: "Home" },
      { href: pageSlugs.experience, label: "Experience" },
      { href: pageSlugs.projects, label: "Projects" },
      { href: pageSlugs.about, label: "About" },
      { href: pageSlugs.contact, label: "Contact" },
    ],
    metadata: {
      defaultTitle: "Javier Sánchez Lancha | Backend Software Engineer · Java & Spring",
      defaultDescription:
        "Javier Sánchez Lancha is a Backend Software Engineer focused on Java and Spring, with experience in SAP Commerce Cloud, APIs and integrations.",
      keywords: [
        "Backend Software Engineer",
        "Java Backend Developer",
        "Spring Developer",
        "SAP Commerce Cloud",
        "Java",
        "Spring Framework",
        "Spring MVC",
        "REST APIs",
        "SQL",
        "Integrations",
        "Production Support",
        "E-commerce B2B",
      ],
      pages: {
        experience: {
          title: "Experience | Javier Sánchez Lancha",
          description:
            "Professional experience as a Backend Software Engineer working with Java, Spring, SAP Commerce Cloud, REST APIs, SQL, integrations and production support.",
          keywords: [
            "Backend Software Engineer experience",
            "Java Spring engineer",
            "Enterprise platform backend",
            "SAP Commerce Cloud backend engineer",
          ],
        },
        projects: {
          title: "Projects | Javier Sánchez Lancha",
          description:
            "Backend case studies with Java, Spring and SAP Commerce Cloud covering batch processing, integrations, B2B commerce and incident investigation.",
          keywords: [
            "Java backend portfolio",
            "Enterprise platform projects",
            "E-commerce platforms engineer",
            "SAP Commerce Cloud case studies",
          ],
        },
        about: {
          title: "About | Javier Sánchez Lancha",
          description:
            "Learn how I built my profile as a Backend Engineer, focused on production systems, integrations, business logic and collaboration with technical and functional teams.",
          keywords: [
            "Backend engineering profile",
            "AI-assisted workflows",
            "Java Spring software engineer",
            "Backend engineer for business platforms",
          ],
        },
        contact: {
          title: "Contact | Javier Sánchez Lancha",
          description:
            "Contact Javier Sánchez Lancha for Backend Software Engineer or Java Backend Developer opportunities focused on Java, Spring, APIs, SQL, SAP Commerce Cloud and integrations.",
          keywords: [
            "Backend Software Engineer contact",
            "Java Backend Developer contact",
            "Spring Developer contact",
            "Enterprise platform engineer",
          ],
        },
        projectDetail: {
          title: "Project detail | Javier Sánchez Lancha",
          description:
            "A real project explained through context, problem, technical solution, stack, and what it shows about my backend profile.",
          keywords: [
            "Software engineering case study",
            "Enterprise platform project",
            "Java backend project",
            "SAP Commerce Cloud project",
          ],
        },
      },
    },
    ctas: {
      resume: "Download Resume",
      email: "Send email",
      linkedin: "Open LinkedIn",
      contact: "Contact Me",
      experience: "View Experience",
      projects: "View Projects",
      about: "About Me",
    },
    home: {
      hero: {
        eyebrow: "Backend Software Engineer",
        title: "Backend Software Engineer",
        summary:
          "I am a Backend Software Engineer focused on Java and Spring, with experience in SAP Commerce Cloud and production platforms.",
        proof:
          "I design services, REST APIs and SOAP integrations, and work with SQL, batch processing and incident investigation.",
        highlights: [
          {
            label: { es: "Más de 4 años", en: "4+ years experience" },
            shortLabel: { es: "Más de 4 años", en: "4+ years experience" },
          },
          {
            label: { es: "Java Backend", en: "Java Backend" },
            shortLabel: { es: "Java Backend", en: "Java Backend" },
          },
          {
            label: { es: "Soporte productivo", en: "Production support" },
            shortLabel: { es: "Soporte productivo", en: "Production support" },
          },
          {
            label: { es: "SAP Commerce Cloud", en: "SAP Commerce Cloud" },
            shortLabel: { es: "SAP Commerce Cloud", en: "SAP Commerce Cloud" },
          },
        ],
        supportLinks: [
          { href: "/experience", label: "View Experience" },
          { href: "/contact", label: "Contact Me" },
          { href: getCvFilePath("en"), label: "Download Resume", external: true },
        ],
      },
      strengths: {
        eyebrow: "Core strengths",
        title: "Fast backend fit signals",
        description:
          "A short read to decide whether it is worth going deeper into experience and projects.",
        items: [
          {
            title: { es: "Java, Spring y SQL", en: "Java, Spring, and SQL" },
            body: {
              es: "Trabajo backend sobre servicios, APIs REST, modelos de datos, consultas y lógica de negocio.",
              en: "Backend work across services, REST APIs, data models, queries, and business logic.",
            },
          },
          {
            title: { es: "SAP Commerce Cloud", en: "SAP Commerce Cloud" },
            body: {
              es: "Especialización práctica en commerce, Backoffice, FlexibleSearch, jobs, interceptors y validators.",
              en: "Practical specialization across commerce, Backoffice, FlexibleSearch, jobs, interceptors, and validators.",
            },
          },
          {
            title: { es: "Producción e incidencias", en: "Production and incidents" },
            body: {
              es: "Acostumbrado a analizar causas, validar hipótesis y coordinar cambios con QA, negocio y cliente.",
              en: "Used to analyzing causes, validating hypotheses, and coordinating changes with QA, business teams, and clients.",
            },
          },
          {
            title: { es: "Integraciones", en: "Integrations" },
            body: {
              es: "Experiencia conectando sistemas, flujos de e-commerce y necesidades funcionales sin perder estabilidad.",
              en: "Experience connecting systems, commerce flows, and functional needs without losing stability.",
            },
          },
        ],
      },
      career: {
        eyebrow: "Experience",
        title: "Professional growth with a clear backend and production direction",
        description:
          "From SAP and B2B foundations to a stronger Java and Spring backend profile shaped by context, integrations, and product decisions.",
      },
      value: {
        eyebrow: "Professional value",
        title: "What best represents my value",
        description: "A brief synthesis of the kind of backend work where I bring the most value.",
        items: [
          {
            title: { es: "Trabajo en producción", en: "Production work" },
            body: {
              es: "Me interesa que el backend funcione bien cuando hay datos, integraciones, incidencias y usuarios dependiendo del sistema.",
              en: "I care about backend work that holds up when there is data, integrations, incidents, and users depending on the system.",
            },
          },
          {
            title: { es: "Colaboración operativa", en: "Operational collaboration" },
            body: {
              es: "Trabajo bien cerca de QA, negocio y cliente para convertir dudas funcionales en decisiones técnicas accionables.",
              en: "I work well with QA, business teams, and clients to turn functional uncertainty into actionable technical decisions.",
            },
          },
          {
            title: { es: "Ejecución con criterio", en: "Practical execution" },
            body: {
              es: "Priorizo entender el estándar, aislar el problema y entregar cambios que el equipo pueda mantener.",
              en: "I focus on understanding the standard, isolating the problem, and delivering changes the team can maintain.",
            },
          },
          {
            title: { es: "IA como apoyo técnico", en: "AI for technical work" },
            body: {
              es: "La uso para acelerar lectura, documentación y primeras hipótesis, manteniendo siempre la revisión técnica final.",
              en: "I use it to speed up reading, documentation, and early hypotheses while keeping final technical review with me.",
            },
          },
        ],
      },
      projects: {
        eyebrow: "Featured work",
        title: "Work presented through problem, solution, and impact",
        description:
          "Three concrete cases showing the problem, the technical decision, and the impact of each intervention.",
      },
      ai: {
        eyebrow: "AI in technical work",
        title: "AI as support for technical analysis",
        description: "I use AI for technical analysis, debugging, testing hypotheses and preparing solutions. I own technical decisions, implementation and manual functional validation before QA.",
        context: "The comparison uses tasks of comparable complexity and the ratio of logged to estimated effort.",
        metricsNote: "An observational comparison of 12 January tasks and 36 tasks from 1 March to 20 November 2026. The relative difference is approximately 29.4% and does not establish a causal effect on productivity.",
        note: "Technical decisions, implementation and manual functional validation locally remain my responsibility.",
        items: [
          {
            title: {
              es: "Dónde utilizo IA",
              en: "Where I use AI",
            },
            body: {
              es: "Análisis técnico\nDepuración\nContraste de hipótesis\nPreparación de soluciones",
              en: "Technical analysis\nDebugging\nTesting hypotheses\nPreparing solutions",
            },
          },
          {
            title: {
              es: "Qué valido personalmente",
              en: "What I validate myself",
            },
            body: {
              es: "Decisiones técnicas\nImplementación\nPruebas funcionales manuales en local\nEntrega al equipo funcional de QA",
              en: "Technical decisions\nImplementation\nManual functional checks locally\nHandoff to the functional QA team",
            },
          },
        ],
        metrics: [
          {
            title: {
              es: "Esfuerzo registrado / estimado",
              en: "Logged / estimated effort",
            },
            highlight: {
              es: "de reducción relativa observada del ratio",
              en: "observed relative reduction in the ratio",
            },
            beforeLabel: {
              es: "Enero de 2026",
              en: "January 2026",
            },
            beforeValue: 66.9,
            beforeCount: 12,
            afterLabel: {
              es: "1 de marzo – 20 de noviembre de 2026",
              en: "1 March – 20 November 2026",
            },
            afterValue: 47.2,
            afterCount: 36,
          },
        ],
      },
      skills: {
        eyebrow: "Areas of work",
        title: "Technologies and areas of work",
        description: "Professional backend and SAP Commerce experience, with tools and personal projects identified separately.",
        categories: [
          {
            title: {
              es: "Backend profesional",
              en: "Professional backend",
            },
            items: ["Java 17", "Spring Framework", "Spring MVC", "REST", "SOAP", "SQL"],
          },
          {
            title: {
              es: "SAP Commerce Cloud",
              en: "SAP Commerce Cloud",
            },
            items: ["SAP Commerce Cloud", "Backoffice", "FlexibleSearch", "CronJobs", "Solr", "ImpEx"],
          },
          {
            title: {
              es: "Herramientas",
              en: "Tools",
            },
            items: ["Git", "Docker", "Postman", "Kibana"],
          },
          {
            title: {
              es: "Proyecto personal",
              en: "Personal project",
            },
            items: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "RLS", "CI"],
          },
        ],
      },
      contact: {
        eyebrow: "Contact",
        title: "Let’s talk",
        description:
          "Email, LinkedIn, and resume for a quick fit check.",
        fitTitle: "Especially strong fit for teams looking for",
        fitBullets: [
          "A Backend/Java Developer with experience in APIs, integrations, and product logic",
          "Someone who uses generative AI to accelerate execution and analysis without sacrificing quality",
          "A profile with strong design and complex problem-solving skills across product, QA, business, and client collaboration",
          "SAP Commerce Cloud as a specialization in commerce backend development",
        ],
      },
    },
    pages: {
      experience: {
        eyebrow: "Experience",
        title: "Backend experience with Java and Spring",
        intro: "My experience spans SAP ABAP, backend development on SAP Commerce and work on a production platform.",
        scanTitle: "Quick read",
        scanBody: "Four stages with distinct responsibilities and contexts.",
        scanBullets: ["SAP ABAP and initial SAP Commerce experience at Airbus.", "Java and Spring for workflows, APIs and data on SAP Commerce.", "Batch processing, integrations and troubleshooting at BuildingCenter."],
        valueEyebrow: "Progression",
        valueTitle: "How my work has evolved",
        valueDescription: "Each stage adds a specific context to my backend experience.",
        valueItems: [
          {
            title: {
              es: "Base SAP",
              en: "SAP foundation",
            },
            body: {
              es: "Comencé con SAP ABAP y tareas iniciales de configuración de SAP Commerce en Airbus.",
              en: "I began with SAP ABAP and initial SAP Commerce configuration for Airbus.",
            },
          },
          {
            title: {
              es: "Backend de comercio",
              en: "Commerce backend",
            },
            body: {
              es: "Amplié workflows de precios y ofertas, APIs REST y modelos de datos en Stratesys.",
              en: "I extended pricing and offer workflows, REST APIs and data models at Stratesys.",
            },
          },
          {
            title: {
              es: "Construcción B2B",
              en: "B2B development",
            },
            body: {
              es: "En Claro Perú contribuí a una plataforma previa al lanzamiento y a la preparación de infraestructura.",
              en: "At Claro Perú I contributed to a pre-launch platform and infrastructure preparation.",
            },
          },
          {
            title: {
              es: "Plataforma en producción",
              en: "Production platform",
            },
            body: {
              es: "En BuildingCenter diseño servicios e integraciones e investigo incidencias con datos y logs.",
              en: "At BuildingCenter I design services and integrations and investigate incidents using data and logs.",
            },
          },
        ],
      },
      projects: {
        eyebrow: "Projects",
        title: "Backend case studies",
        intro: "Professional cases from BuildingCenter, Claro Perú and Airbus, alongside a personal CRM prototype.",
        scanTitle: "What to look for",
        scanBody: "Each case presents its context, problem, technical contribution and available outcome.",
        scanBullets: ["Project context and status.", "Decisions about data, flows and integrations.", "Demonstrated results and the scope of my contribution."],
      },
      about: {
        eyebrow: "About",
        title: "Backend Software Engineer with Java and Spring",
        intro: "I have more than four years of experience in enterprise software. I work with Java, Spring and SAP Commerce Cloud on services, integrations and incident investigation.",
        summaryTitle: "Working style",
        summaryBody: "Before implementing, I review affected flows and data. I manually validate changes locally before handing them to QA.",
        principlesTitle: "How I work",
        principlesIntro: "These habits guide my technical work.",
        principlesItems: [
          {
            title: {
              es: "Antes de implementar",
              en: "Before implementing",
            },
            body: {
              es: "Reviso el flujo, los datos afectados y el comportamiento estándar de la plataforma.",
              en: "I review the flow, affected data and standard platform behavior.",
            },
          },
          {
            title: {
              es: "Investigación de incidencias",
              en: "Incident investigation",
            },
            body: {
              es: "Contrasto síntomas e hipótesis con logs, Kibana, SQL y FlexibleSearch.",
              en: "I test symptoms and hypotheses against logs, Kibana, SQL and FlexibleSearch.",
            },
          },
          {
            title: {
              es: "Soluciones y validación",
              en: "Solutions and validation",
            },
            body: {
              es: "Diseño el cambio y compruebo manualmente su comportamiento funcional en local antes de entregarlo a QA.",
              en: "I design changes and manually check their functional behavior locally before handing them to QA.",
            },
          },
          {
            title: {
              es: "IA como apoyo",
              en: "AI support",
            },
            body: {
              es: "Uso IA para analizar, depurar y preparar opciones. Las decisiones y la implementación quedan bajo mi responsabilidad.",
              en: "I use AI for analysis, debugging and preparing options. I remain responsible for decisions and implementation.",
            },
          },
        ],
        focusTitle: "Professional focus",
        focusBody: "My focus is Java and Spring backend engineering, with hands-on experience in SAP Commerce Cloud.",
        trajectoryTitle: "My professional path",
        trajectoryIntro: "I moved from SAP ABAP and initial SAP Commerce work into backend development and production incident investigation.",
        trajectoryItems: [
          {
            title: {
              es: "SAP ABAP y Commerce",
              en: "SAP ABAP and Commerce",
            },
            body: {
              es: "En Airbus desarrollé lógica ABAP y configuré tipos, atributos y Backoffice durante mi primera etapa en SAP Commerce.",
              en: "At Airbus I developed ABAP logic and configured types, attributes and Backoffice in my initial SAP Commerce period.",
            },
          },
          {
            title: {
              es: "Java y Spring",
              en: "Java and Spring",
            },
            body: {
              es: "En Stratesys y Claro Perú trabajé en workflows, datos, APIs y funcionalidades de comercio.",
              en: "At Stratesys and Claro Perú I worked on workflows, data, APIs and commerce features.",
            },
          },
          {
            title: {
              es: "BuildingCenter",
              en: "BuildingCenter",
            },
            body: {
              es: "Actualmente diseño soluciones backend, desarrollo integraciones e investigo incidencias en una plataforma en producción.",
              en: "I currently design backend solutions, develop integrations and investigate incidents on a production platform.",
            },
          },
        ],
        valueTitle: "Areas of experience",
        valueIntro: "Professional work in backend engineering and business platforms.",
        valueItems: ["Java and Spring Framework", "REST and SOAP APIs", "SQL and data modeling", "Batch processing", "Incident investigation", "Manual functional validation"],
        learningTitle: "How I keep learning",
        learningIntro: "I start with concrete problems, review evidence and validate solutions.",
        learningItems: [
          {
            title: {
              es: "Investigación de incidencias",
              en: "Incident investigation",
            },
            body: {
              es: "Contrasto síntomas e hipótesis con logs, Kibana, SQL y FlexibleSearch.",
              en: "I test symptoms and hypotheses against logs, Kibana, SQL and FlexibleSearch.",
            },
          },
          {
            title: {
              es: "Soluciones y validación",
              en: "Solutions and validation",
            },
            body: {
              es: "Diseño el cambio y compruebo manualmente su comportamiento funcional en local antes de entregarlo a QA.",
              en: "I design changes and manually check their functional behavior locally before handing them to QA.",
            },
          },
          {
            title: {
              es: "IA como apoyo",
              en: "AI support",
            },
            body: {
              es: "Uso IA para analizar, depurar y preparar opciones. Las decisiones y la implementación quedan bajo mi responsabilidad.",
              en: "I use AI for analysis, debugging and preparing options. I remain responsible for decisions and implementation.",
            },
          },
        ],
        outsideTitle: "Personal project",
        outsideBody: "Flecha Extreme is a collaborative prototype using Next.js, TypeScript, Supabase and PostgreSQL. I worked on the accounting model, payment triggers, RLS policies and CI checks.",
        outsideSecondaryBody: "The demo uses synthetic data. The school never adopted the prototype for its operations.",
        technicalTitle: "Technologies from my professional experience",
        technicalIntro: "Java and Spring for backend development, with SAP Commerce Cloud as a specialization.",
        ctaTitle: "Let’s talk about backend",
        ctaBody: "I welcome conversations about Java, Spring, integrations and product opportunities.",
      },
      contact: {
        eyebrow: "Contact",
        title: "Let's talk about backend, integrations and product",
        intro:
          "Open to Backend Software Engineer and Java Backend Developer opportunities, especially in environments involving Java, Spring, APIs, SQL, SAP Commerce Cloud, integrations and production support. I am available for remote opportunities from Spain with international companies.",
        fitIntro: "The environments where I usually provide the most practical experience and impact.",
        fitTitle: "Best-fit opportunities",
        fitBullets: [
          "Java/Spring backend with experience in business logic, integrations and APIs.",
          "Production support, incidents and feature evolution alongside QA, business and clients.",
          "SAP Commerce Cloud as a specialization in commerce backend development.",
        ],
        channelsTitle: "Contact channels",
        channelsItems: [
          { label: "Email", value: siteSettings.email, href: `mailto:${siteSettings.email}` },
          { label: "LinkedIn", value: "linkedin.com/in/javiersanchezlancha", href: siteSettings.linkedin },
          { label: "CV", value: "Available for immediate review", href: getCvFilePath("en") },
        ],
        locationTitle: "Location and fit",
        locationBody: "Seville, Spain\n\nJava · Spring · REST APIs\nProduct-oriented backend development",
        secondaryLinksTitle: "Explore more",
      },
    },
    footer: {
      note: "",
      availability:
        "Available for opportunities where backend engineering, integrations, and pragmatic delivery matter as much as the stack itself.",
      builtWith: "Built with Next.js, TypeScript, and a practical engineering mindset.",
    },
  },
};
