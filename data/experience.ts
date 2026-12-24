import type { ExperienceEntry } from "@/data/types";

const localized = (es: string, en: string) => ({ es, en });

const responsibilitiesLabel = localized("Ver responsabilidades", "View responsibilities");

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "stratesys-enterprise-platforms",
    signals: [localized("Lotes", "Batch processing"), localized("Integraciones", "Integrations"), localized("Incidencias", "Incidents")],
    badge: localized("Experiencia actual", "Current experience"),
    period: localized("Junio 2024 – Actualidad", "June 2024 – Present"),
    company: "Stratesys",
    title: localized("Ingeniero de software backend", "Backend Software Engineer"),
    subtitle: localized("BuildingCenter · Java, Spring y SAP Commerce Cloud", "BuildingCenter · Java, Spring and SAP Commerce Cloud"),
    description: localized(
      "Desarrollo backend para una plataforma SAP Commerce Cloud en producción. Diseño soluciones técnicas, servicios, modelos de datos, reglas de negocio, CronJobs e integraciones.",
      "I develop backend features for a production SAP Commerce Cloud platform. I design technical solutions, services, data models, business rules, CronJobs and integrations.",
    ),
    cardImpact: localized(
      "Backend en producción con Java y Spring, procesamiento por lotes e investigación de incidencias.",
      "Production backend work with Java and Spring, batch processing and incident investigation.",
    ),
    cardHighlights: [
      localized("Exportaciones por lotes de 1.000 registros configurables.", "Exports in configurable batches of 1,000 records."),
      localized("Servicios, modelos de datos, workflows e integraciones REST/SOAP.", "Services, data models, workflows and REST/SOAP integrations."),
      localized("Diagnóstico con logs, Kibana, SQL y FlexibleSearch.", "Troubleshooting with logs, Kibana, SQL and FlexibleSearch."),
    ],
    buttonLabel: responsibilitiesLabel,
    modalSubtitle: localized("Stratesys · BuildingCenter · Junio 2024 – Actualidad", "Stratesys · BuildingCenter · June 2024 – Present"),
    modalSummary: localized(
      "Trabajo en una plataforma SAP Commerce Cloud en producción, desde el diseño de soluciones backend hasta su validación funcional local.",
      "I work on a production SAP Commerce Cloud platform, from designing backend solutions to local functional validation.",
    ),
    context: localized(
      "La plataforma requiere evolucionar servicios e integraciones y diagnosticar incidencias sobre flujos en uso.",
      "The platform requires changes to services and integrations alongside investigation of incidents in active flows.",
    ),
    responsibilities: [
      localized("Diseño de servicios, modelos de datos, reglas de negocio, workflows y CronJobs con Java, Spring y SAP Commerce Cloud.", "Design services, data models, business rules, workflows and CronJobs with Java, Spring and SAP Commerce Cloud."),
      localized("Implementación de exportaciones por lotes configurables y revisión de interceptores innecesarios.", "Implement configurable batch exports and review unnecessary interceptors."),
      localized("Desarrollo de APIs REST e integraciones SOAP, callbacks y exportaciones paginadas.", "Develop REST APIs, SOAP integrations, callbacks and paginated exports."),
      localized("Investigación de incidencias de producción mediante logs, Kibana, SQL y FlexibleSearch.", "Investigate production incidents using logs, Kibana, SQL and FlexibleSearch."),
      localized("Estimación de desarrollos pequeños y pruebas funcionales manuales en local antes de entregar al equipo funcional de QA.", "Estimate small changes and perform manual functional testing locally before handing them to the functional QA team."),
    ],
    stack: ["Java 17", "Spring Framework", "Spring MVC", "SAP Commerce Cloud", "REST", "SOAP", "SQL", "FlexibleSearch", "Kibana", "CronJobs"],
    modalImpact: localized(
      "Una ejecución en QA procesó unos 600.000 registros en aproximadamente 35 minutos tras introducir lotes y omitir interceptores innecesarios.",
      "A QA run processed about 600,000 records in approximately 35 minutes after introducing batching and bypassing unnecessary interceptors.",
    ),
    modalHighlights: [
      {
        title: localized("Procesamiento por lotes", "Batch processing"),
        body: localized("Apliqué lotes configurables de 1.000 registros para abordar el agotamiento de memoria durante las exportaciones.", "I introduced configurable 1,000-record batches to address memory exhaustion during exports."),
      },
      {
        title: localized("Validación previa a QA", "Pre-QA validation"),
        body: localized("Estimo cambios pequeños y compruebo manualmente su comportamiento funcional en local antes de la entrega a QA.", "I estimate small changes and manually check their functional behavior locally before the QA handoff."),
      },
    ],
    focusAreas: ["Backend Engineering", "Batch Processing", "Integrations", "Production Incident Investigation"],
  },
  {
    id: "minsait-sap-commerce-on-premises",
    signals: [localized("Prelanzamiento", "Pre-launch"), localized("B2B", "B2B"), localized("Solr", "Solr")],
    badge: localized("Proyecto previo al lanzamiento", "Pre-launch project"),
    period: localized("Enero 2024 – Junio 2024", "January 2024 – June 2024"),
    company: "Minsait",
    title: localized("Ingeniero de software backend", "Backend Software Engineer"),
    subtitle: localized("Claro Perú · B2B on-premises", "Claro Perú · On-premises B2B"),
    description: localized(
      "Desarrollé junto a un equipo una plataforma B2B de telecomunicaciones desde una instalación estándar de SAP Commerce, en fase previa al lanzamiento.",
      "I co-developed a pre-launch, on-premises B2B telecom platform from a standard SAP Commerce installation.",
    ),
    cardImpact: localized(
      "Desarrollo de carrito, listados y detalle de producto sobre SAP Commerce en un equipo de tres desarrolladores.",
      "Developed cart, product listing and product detail features on SAP Commerce in a three-developer team.",
    ),
    cardHighlights: [
      localized("Inicié la organización del backlog en Jira con el cliente y el responsable del proyecto.", "Initiated backlog organization in Jira with the client and project lead."),
      localized("Carrito, PLP, PDP, controllers, Backoffice, Solr y Accelerator Storefront.", "Cart, PLP, PDP, controllers, Backoffice, Solr and Accelerator Storefront."),
      localized("Colaboré en la preparación de servidores y despliegues con Kubernetes.", "Helped prepare servers and Kubernetes-based deployments."),
    ],
    buttonLabel: responsibilitiesLabel,
    modalSubtitle: localized("Minsait · Claro Perú · Enero 2024 – Junio 2024", "Minsait · Claro Perú · January 2024 – June 2024"),
    modalSummary: localized(
      "Me incorporé cuando existía prácticamente la instalación estándar. El equipo estaba formado por dos desarrolladores backend y uno frontend.",
      "I joined when little beyond the standard installation was in place. The team comprised two backend developers and one frontend developer.",
    ),
    context: localized(
      "Proyecto B2B de telecomunicaciones on-premises que seguía en fase previa al lanzamiento al terminar mi etapa.",
      "An on-premises B2B telecom project that remained in its pre-launch phase when my time on it ended.",
    ),
    responsibilities: [
      localized("Inicié la organización del backlog en Jira junto con el cliente y el responsable del proyecto.", "Initiated backlog organization in Jira with the client and project lead."),
      localized("Desarrollé carrito, listado y detalle de producto, controllers y funcionalidades de Accelerator Storefront.", "Developed cart, product listing and detail pages, controllers and Accelerator Storefront features."),
      localized("Configuré Backoffice y trabajé en la indexación con Solr.", "Configured Backoffice and worked on Solr indexing."),
      localized("Colaboré en la configuración de servidores de QA y de producción previstos y en la preparación de despliegues con Kubernetes.", "Helped configure QA and planned production servers and prepare Kubernetes-based deployments."),
    ],
    stack: ["Java", "Spring Framework", "SAP Commerce (on-premises)", "Accelerator Storefront", "Backoffice", "Solr", "Kubernetes"],
    modalImpact: localized(
      "El proyecto estaba avanzado al salir de la etapa, con funcionalidades B2B implementadas. Durante ese periodo no llegó a producción.",
      "The project was at an advanced stage when I left, with B2B features implemented. It did not reach production during my time on it.",
    ),
    modalHighlights: [
      {
        title: localized("Organización inicial", "Initial organization"),
        body: localized("Ayudé a convertir los requisitos del cliente en un backlog organizado junto al responsable del proyecto.", "I helped turn client requirements into an organized backlog with the project lead."),
      },
      {
        title: localized("Infraestructura prevista", "Planned infrastructure"),
        body: localized("La colaboración con Kubernetes se limitó a preparar los entornos y despliegues previstos del proyecto.", "My Kubernetes work covered preparation of the project's planned environments and deployments."),
      },
    ],
  },
  {
    id: "stratesys-junior-sap-commerce-cloud",
    signals: [localized("Precios", "Pricing"), localized("APIs REST", "REST APIs"), localized("Datos", "Data")],
    badge: localized("Consolidación backend", "Backend development"),
    period: localized("Marzo 2023 – Diciembre 2023", "March 2023 – December 2023"),
    company: "Stratesys",
    title: localized("Ingeniero de software júnior", "Junior Software Engineer"),
    subtitle: localized("Java y Spring · SAP Commerce Cloud", "Java and Spring · SAP Commerce Cloud"),
    description: localized(
      "Consolidé mi experiencia backend con Java y Spring mediante workflows de precios y ofertas, APIs REST y extensiones del modelo de datos.",
      "I developed my Java and Spring backend experience through pricing and offer workflows, REST APIs and data model extensions.",
    ),
    cardImpact: localized(
      "Desarrollo de workflows de precios y ofertas, endpoints REST y modelos de datos en SAP Commerce.",
      "Developed pricing and offer workflows, REST endpoints and data models in SAP Commerce.",
    ),
    cardHighlights: [
      localized("Extensión de workflows de precios y ofertas.", "Extended pricing and offer workflows."),
      localized("Desarrollo de endpoints REST y modelos de datos.", "Developed REST endpoints and data models."),
      localized("Diagnóstico de problemas de integración y validación de correcciones.", "Diagnosed integration problems and validated fixes."),
    ],
    buttonLabel: responsibilitiesLabel,
    modalSubtitle: localized("Stratesys · Marzo 2023 – Diciembre 2023", "Stratesys · March 2023 – December 2023"),
    modalSummary: localized(
      "Etapa de consolidación como desarrollador backend Java y Spring sobre SAP Commerce.",
      "A period of consolidation as a Java and Spring backend developer on SAP Commerce.",
    ),
    context: localized(
      "Trabajo sobre funcionalidades de precios y ofertas e integraciones de una plataforma de comercio.",
      "Work on pricing and offer features and integrations for a commerce platform.",
    ),
    responsibilities: [
      localized("Ampliación de workflows de precios y ofertas.", "Extended pricing and offer workflows."),
      localized("Desarrollo de endpoints REST y extensiones del modelo de datos.", "Developed REST endpoints and data model extensions."),
      localized("Diagnóstico de fallos de integración y validación de las correcciones.", "Diagnosed integration failures and validated fixes."),
    ],
    stack: ["Java", "Spring Framework", "Spring MVC", "SAP Commerce Cloud", "REST", "SQL"],
    modalImpact: localized(
      "Amplié funcionalidades de precios y ofertas y validé correcciones de integración.",
      "I extended pricing and offer features and validated integration fixes.",
    ),
    modalHighlights: [
      {
        title: localized("Flujos de negocio", "Business workflows"),
        body: localized("Trabajé en la relación entre las reglas de precios, las ofertas y los datos de la plataforma.", "I worked on the relationship between pricing rules, offers and platform data."),
      },
    ],
  },
  {
    id: "accenture-application-development-associate",
    signals: [localized("SAP ABAP", "SAP ABAP"), localized("SAP Commerce", "SAP Commerce"), localized("Backoffice", "Backoffice")],
    badge: localized("Experiencia inicial", "Early experience"),
    period: localized("Julio 2022 – Marzo 2023", "July 2022 – March 2023"),
    company: "Accenture",
    title: localized("Asociado de desarrollo de aplicaciones", "Application Development Associate"),
    subtitle: localized("Airbus · SAP ABAP y primera experiencia en SAP Commerce", "Airbus · SAP ABAP and initial SAP Commerce experience"),
    description: localized(
      "Comencé con desarrollo de lógica de negocio en SAP ABAP y tuve una primera experiencia profesional de unos tres meses en SAP Commerce para Airbus.",
      "I started with SAP ABAP business logic and gained approximately three months of initial professional SAP Commerce experience for Airbus.",
    ),
    cardImpact: localized(
      "Primera etapa profesional en SAP ABAP y configuración inicial de SAP Commerce para una plataforma B2B de repuestos.",
      "Early professional work in SAP ABAP and initial SAP Commerce configuration for a B2B parts platform.",
    ),
    cardHighlights: [
      localized("Desarrollo de lógica de negocio en SAP ABAP.", "Developed business logic in SAP ABAP."),
      localized("Primera experiencia en SAP Commerce durante unos tres meses.", "Approximately three months of initial SAP Commerce experience."),
      localized("Configuración de tipos, atributos y Backoffice para repuestos de aeronaves y helicópteros.", "Configured types, attributes and Backoffice for aircraft and helicopter parts."),
    ],
    buttonLabel: responsibilitiesLabel,
    modalSubtitle: localized("Accenture · Airbus · Julio 2022 – Marzo 2023", "Accenture · Airbus · July 2022 – March 2023"),
    modalSummary: localized(
      "Mi primera etapa profesional combinó trabajo en SAP ABAP con una primera contribución a SAP Commerce en un proyecto B2B de Airbus.",
      "My first professional role combined SAP ABAP work with an initial contribution to SAP Commerce on an Airbus B2B project.",
    ),
    context: localized(
      "La plataforma B2B estaba orientada a piezas de aeronaves y helicópteros.",
      "The B2B platform focused on aircraft and helicopter parts.",
    ),
    responsibilities: [
      localized("Desarrollé lógica de negocio en SAP ABAP.", "Developed business logic in SAP ABAP."),
      localized("Durante unos tres meses contribuí a la configuración de tipos, atributos y Backoffice de SAP Commerce.", "For approximately three months I contributed to SAP Commerce type, attribute and Backoffice configuration."),
    ],
    stack: ["SAP ABAP", "SAP Commerce", "Backoffice", "B2B"],
    modalImpact: localized(
      "Adquirí una primera base práctica en SAP Commerce a través de tareas de configuración.",
      "I gained initial hands-on SAP Commerce experience through configuration tasks.",
    ),
    modalHighlights: [
      {
        title: localized("Primera experiencia en SAP Commerce", "Initial SAP Commerce experience"),
        body: localized("Configuré tipos, atributos y Backoffice como parte del equipo del proyecto.", "I configured types, attributes and Backoffice as part of the project team."),
      },
    ],
  },
];
