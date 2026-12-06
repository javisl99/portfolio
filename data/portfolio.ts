export const projectSlugs = {
  buildingCenter: "buildingcenter-incidental-evolutivo",
  claro: "claro-peru-standard-customizations",
  airbus: "airbus-b2b-foundation",
  flecha: "flecha-extreme-backoffice",
} as const;

export const projectOrder = Object.values(projectSlugs);

export const projectTeasers: Record<string, { es: string; en: string }> = {
  [projectSlugs.buildingCenter]: {
    es: "Cambios en reglas de negocio y diagnóstico de incidencias en producción con logs y SQL.",
    en: "Business rule changes and production incident investigation using logs and SQL.",
  },
  [projectSlugs.claro]: {
    es: "APIs REST e integraciones para una plataforma B2B con flujos de compra, precios y stock.",
    en: "REST APIs and integrations for a B2B platform with checkout, pricing, and stock workflows.",
  },
  [projectSlugs.airbus]: {
    es: "Implementación y mantenimiento SAP/ABAP en un proyecto B2B.",
    en: "SAP/ABAP implementation and maintenance on a B2B project.",
  },
  [projectSlugs.flecha]: {
    es: "CRM de una escuela náutica para reservas, cobros y contabilidad.",
    en: "A watersports school CRM for bookings, payments, and accounts.",
  },
};

export const portfolioCopy = {
  es: {
    nav: ["Experiencia", "Stack", "Proyectos", "Sobre mí", "Contacto"],
    skip: "Saltar al contenido",
    menu: "Menú",
    languages: "Idioma",
    profile: "Desarrollo APIs REST e integraciones con Java y Spring. En Stratesys aplico esa experiencia a una plataforma SAP Commerce Cloud en producción, donde implemento reglas de negocio e investigo incidencias.",
    experienceLink: "Ver experiencia",
    stackAction: "Stack y habilidades",
    cv: "Descargar CV",
    focus: "Perfil técnico",
    focusRows: [
      ["Backend", "Java · Spring"],
      ["Sistemas conectados", "APIs REST · Integraciones"],
      ["Operación", "Diagnóstico con logs y SQL"],
    ],
    capabilities: "Capacidades",
    stackLink: "Ver stack completo",
    selected: "Proyectos seleccionados",
    allProjects: "Ver todos los proyectos",
    professional: "Trabajo profesional",
    personal: "Proyecto personal colaborativo",
    more: "Más proyectos",
  },
  en: {
    nav: ["Experience", "Stack", "Projects", "About", "Contact"],
    skip: "Skip to content",
    menu: "Menu",
    languages: "Language",
    profile: "I build REST APIs and integrations with Java and Spring. At Stratesys, I apply that experience to a live SAP Commerce Cloud platform, where I implement business rules and investigate incidents.",
    experienceLink: "View experience",
    stackAction: "Stack and skills",
    cv: "Download CV",
    focus: "Technical profile",
    focusRows: [
      ["Backend", "Java · Spring"],
      ["Connected systems", "REST APIs · Integrations"],
      ["Production support", "Troubleshooting with logs and SQL"],
    ],
    capabilities: "Capabilities",
    stackLink: "View full stack",
    selected: "Selected work",
    allProjects: "View all projects",
    professional: "Professional work",
    personal: "Collaborative personal project",
    more: "More projects",
  },
} as const;

export const skillGroups = [
  {
    id: "backend",
    title: { es: "Backend y APIs", en: "Backend and APIs" },
    description: { es: "Desarrollo de servicios, lógica de negocio y APIs REST con Java y Spring.", en: "Building services, business logic, and REST APIs with Java and Spring." },
    tools: ["Java", "Spring", "REST"],
    project: projectSlugs.claro,
    projectName: "Claro Perú",
  },
  {
    id: "integrations",
    title: { es: "Comercio e integraciones", en: "Commerce and integrations" },
    description: { es: "Extensión de SAP Commerce Cloud para conectar sistemas y adaptar flujos de compra, precios y stock.", en: "Extending SAP Commerce Cloud to connect systems and adapt checkout, pricing, and stock flows." },
    tools: ["SAP Commerce Cloud", "Integration Objects", "Oracle"],
    project: projectSlugs.claro,
    projectName: "Claro Perú",
  },
  {
    id: "data",
    title: { es: "Datos y diagnóstico", en: "Data and troubleshooting" },
    description: { es: "Consultas y lectura de logs para seguir el estado de los datos y acotar la causa de incidencias.", en: "Using queries and logs to trace data and narrow down the cause of incidents." },
    tools: ["SQL", "FlexibleSearch"],
    project: projectSlugs.buildingCenter,
    projectName: "BuildingCenter",
  },
  {
    id: "delivery",
    title: { es: "Producción y validación", en: "Production support and validation" },
    description: { es: "Soporte a procesos batch, reproducción local de incidencias y comprobación con QA y negocio de los flujos afectados por un cambio.", en: "Supporting batch jobs, reproducing incidents locally, and working with QA and business teams to check the workflows a change affects." },
    tools: ["Git", "Backoffice", "Batch jobs"],
    project: projectSlugs.buildingCenter,
    projectName: "BuildingCenter",
  },
  {
    id: "full-stack",
    title: { es: "Full stack complementario", en: "Complementary full-stack work" },
    description: { es: "Modelado relacional, permisos y flujos de reservas y cobros en un CRM colaborativo.", en: "Relational data modelling, permissions, and booking and payment flows in a collaborative CRM." },
    tools: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
    project: projectSlugs.flecha,
    projectName: "Flecha Extreme",
  },
  {
    id: "sap-abap",
    title: { es: "Experiencia previa en SAP / ABAP", en: "Earlier SAP / ABAP experience" },
    description: { es: "Implementación y mantenimiento de desarrollos SAP y primera experiencia con SAP Commerce B2B.", en: "Implementing and maintaining SAP functionality, with early exposure to SAP Commerce B2B." },
    tools: ["SAP", "ABAP"],
    project: projectSlugs.airbus,
    projectName: "Airbus",
  },
] as const;
