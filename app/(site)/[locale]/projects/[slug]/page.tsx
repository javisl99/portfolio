import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArrowUpRight } from "lucide-react";

import { PageIntro, TextLink } from "@/components/ui/portfolio";
import { portfolioCopy, projectSlugs } from "@/data/portfolio";
import { buildUrl, createMetadata } from "@/lib/metadata";
import { isLocale, localizePath, type Locale } from "@/lib/i18n";

import { getAllProjectPaths, getProject } from "@/lib/projects";

export async function generateStaticParams() {
  return getAllProjectPaths();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;

  if (!isLocale(rawLocale)) {
    return {};
  }

  const locale = rawLocale as Locale;
  const project = await getProject(locale, slug);

  if (!project) {
    return {};
  }

  return createMetadata({
    locale,
    title: project.title,
    description: project.summary,
    keywords: [...project.stack, project.role, project.employer, project.client].filter(
      (keyword): keyword is string => Boolean(keyword),
    ),
    path: `/projects/${slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const project = await getProject(locale, slug);

  if (!project) {
    notFound();
  }

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: locale === "es" ? "Inicio" : "Home",
        item: buildUrl(localizePath(locale)),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: locale === "es" ? "Proyectos" : "Projects",
        item: buildUrl(localizePath(locale, "/projects")),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: buildUrl(localizePath(locale, `/projects/${project.slug}`)),
      },
    ],
  };
  const projectStructuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    inLanguage: locale,
    url: buildUrl(localizePath(locale, `/projects/${project.slug}`)),
    creator: {
      "@type": "Person",
      name: "Javier Sánchez Lancha",
    },
    keywords: project.stack,
    about: [project.role, project.employer, project.client, project.domain].filter(Boolean),
  };

  const es = locale === "es";
  const copy = portfolioCopy[locale];
  const personal = project.category === "personal";
  const projectName = project.title.split(": ")[0];

  return (
    <div className="estrato-subpage estrato-case-page" data-project={project.slug}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectStructuredData) }} />
      <PageIntro
        actions={project.slug === projectSlugs.flecha && (
          <div className="estrato-case-actions">
            <a className="estrato-button estrato-primary" href="https://flechaextreme.netlify.app/demo">
              {es ? "Probar demo" : "Try the demo"}<ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a className="estrato-button" href="https://github.com/javisl99/flecha-extreme">
              {es ? "Ver código" : "View source"}<ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        )}
        backLink={{ href: localizePath(locale, "/projects"), label: es ? "Volver a proyectos" : "Back to projects" }}
        intro={project.summary}
        title={projectName}
      >
        <aside className="estrato-case-info">
          <h2>{personal ? copy.personal : copy.professional}</h2>
          <dl>
            <div className="estrato-case-info-wide"><dt>{es ? "Rol" : "Role"}</dt><dd>{project.role}</dd></div>
            {!personal && <div><dt>{es ? "Empresa" : "Employer"}</dt><dd>{project.employer}</dd></div>}
            {!personal && project.client && <div><dt>{es ? "Cliente" : "Client"}</dt><dd>{project.client}</dd></div>}
            <div><dt>{es ? "Año de referencia" : "Case study year"}</dt><dd>{project.year}</dd></div>
            <div className="estrato-case-info-wide">
              <dt>Stack</dt>
              <dd>
                <ul className="estrato-case-stack">
                  {project.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </dd>
            </div>
          </dl>
        </aside>
      </PageIntro>

      <div className="estrato-section estrato-content-band">
        <article className="estrato-wrap estrato-case-content">
          {project.content}
        </article>
      </div>
      <div className="estrato-case-next estrato-support-band">
        <div className="estrato-wrap">
          <TextLink href={localizePath(locale, "/projects")} icon="eye">{copy.more}</TextLink>
        </div>
      </div>
    </div>
  );
}
