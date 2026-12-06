import { CalendarDays } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CvLink, PageIntro, TextLink } from "@/components/ui/portfolio";
import { experienceEntries } from "@/data/experience";
import { projectSlugs } from "@/data/portfolio";
import { siteCopy } from "@/data/site";
import { isLocale, localizePath, type Locale } from "@/lib/i18n";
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
  const pageMeta = siteCopy[locale].metadata.pages.experience;

  return createMetadata({
    locale,
    title: pageMeta.title,
    description: pageMeta.description,
    keywords: pageMeta.keywords,
    path: "/experience",
  });
}

const highlights: Record<string, { responsibilities: number[]; project?: { slug: string; name: string } }> = {
  "stratesys-enterprise-platforms": {
    responsibilities: [1, 2, 3],
    project: { slug: projectSlugs.buildingCenter, name: "BuildingCenter" },
  },
  "minsait-sap-commerce-cloud": {
    responsibilities: [2, 3, 5],
    project: { slug: projectSlugs.claro, name: "Claro Perú" },
  },
  "stratesys-junior-sap-commerce-cloud": { responsibilities: [1, 3] },
  "accenture-application-development-associate": {
    responsibilities: [1, 2],
    project: { slug: projectSlugs.airbus, name: "Airbus" },
  },
};

export default async function ExperiencePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const es = locale === "es";

  return (
    <div className="estrato-subpage">
      <PageIntro title={es ? "Experiencia profesional" : "Professional experience"}>
        <CvLink locale={locale} />
      </PageIntro>
      <div className="estrato-section estrato-content-band">
        <ol className="estrato-wrap estrato-timeline">
          {experienceEntries.map((entry) => {
            const highlight = highlights[entry.id];
            const responsibilities = highlight?.responsibilities.map((index) => entry.responsibilities[index]) ?? entry.responsibilities;
            const project = highlight?.project;
            return (
              <li className="estrato-experience-card" id={entry.id} key={entry.id}>
                <div className="estrato-experience-company">
                  <h2>{entry.company}</h2>
                  <p className="estrato-experience-period"><CalendarDays aria-hidden="true" size={16} />{entry.period[locale]}</p>
                </div>
                <div className="estrato-experience-details">
                  <h3>{entry.title[locale]}</h3>
                  <p>{entry.description[locale]}</p>
                  <ul>
                    {responsibilities.map((item) => <li key={item.en}>{item[locale]}</li>)}
                  </ul>
                  {project && <TextLink href={localizePath(locale, `/projects/${project.slug}`)} icon="eye">{es ? "Ver" : "View"} {project.name}</TextLink>}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
