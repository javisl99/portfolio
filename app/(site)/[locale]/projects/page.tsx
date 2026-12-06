import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageIntro, ProjectList } from "@/components/ui/portfolio";
import { portfolioCopy } from "@/data/portfolio";
import { getProjects } from "@/lib/projects";
import { siteCopy } from "@/data/site";
import { isLocale, type Locale } from "@/lib/i18n";
import { createMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    return {};
  }

  const locale = rawLocale as Locale;
  const pageMeta = siteCopy[locale].metadata.pages.projects;

  return createMetadata({
    locale,
    title: pageMeta.title,
    description: pageMeta.description,
    keywords: pageMeta.keywords,
    path: "/projects",
  });
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = portfolioCopy[locale];
  const projects = await getProjects(locale);

  return (
    <div className="estrato-subpage">
      <PageIntro title={copy.nav[2]} intro={locale === "es" ? "Trabajo profesional y un producto colaborativo, con mi contribución y el stack de cada uno." : "Professional work and a collaborative product, with my contribution and the stack behind each project."} />
      <section aria-labelledby="professional-projects" className="estrato-section estrato-content-band">
        <div className="estrato-wrap estrato-index-section">
          <h2 id="professional-projects">{copy.professional}</h2>
          <ProjectList locale={locale} projects={projects.filter((project) => project.category !== "personal")} />
        </div>
      </section>
      <section aria-labelledby="personal-projects" className="estrato-section estrato-support-band">
        <div className="estrato-wrap estrato-index-section">
          <h2 id="personal-projects">{copy.personal}</h2>
          <ProjectList locale={locale} projects={projects.filter((project) => project.category === "personal")} />
        </div>
      </section>
    </div>
  );
}
