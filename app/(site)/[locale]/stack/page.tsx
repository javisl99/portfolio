import { Activity, Braces, Code2, Database, Layers, Network } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageIntro, TextLink } from "@/components/ui/portfolio";
import { portfolioCopy, skillGroups } from "@/data/portfolio";
import { isLocale, localizePath } from "@/lib/i18n";
import { createMetadata } from "@/lib/metadata";

const descriptions = {
  es: "Tecnologías y prácticas que he aplicado en backend, integraciones y producción, con ejemplos de cada proyecto.",
  en: "Technologies and practices I’ve used in backend development, integrations, and production, with examples from my projects.",
};

const skillIcons = {
  backend: Braces,
  integrations: Network,
  data: Database,
  delivery: Activity,
  "full-stack": Layers,
  "sap-abap": Code2,
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return createMetadata({ locale, title: locale === "es" ? "Stack y capacidades" : "Stack and skills", description: descriptions[locale], path: "/stack" });
}

export default async function StackPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const groups = [
    { id: "professional", title: portfolioCopy[locale].professional, skills: skillGroups.slice(0, 4), band: "estrato-content-band" },
    { id: "complementary", title: locale === "es" ? "Otros contextos" : "Other experience", skills: skillGroups.slice(4), band: "estrato-support-band" },
  ];

  return (
    <div className="estrato-subpage">
      <PageIntro title={locale === "es" ? "Stack y capacidades" : "Stack and skills"} intro={descriptions[locale]} />
      {groups.map(({ id, title, skills, band }) => (
        <section aria-labelledby={`stack-${id}`} className={`estrato-section ${band}`} key={id}>
          <div className="estrato-wrap estrato-index-section">
            <h2 id={`stack-${id}`}>{title}</h2>
            <div className="estrato-skill-grid" data-group={id}>
              {skills.map((skill) => {
                const Icon = skillIcons[skill.id];

                return (
                  <article className="estrato-skill-card" id={skill.id} key={skill.id}>
                    <div className="estrato-skill-heading">
                      <span className="estrato-skill-icon"><Icon aria-hidden="true" size={22} /></span>
                      <h3>{skill.title[locale]}</h3>
                    </div>
                    <p>{skill.description[locale]}</p>
                    <ul aria-label="Stack" className="estrato-skill-tools" role="list">
                      {skill.tools.map((tool) => <li key={tool}>{tool}</li>)}
                    </ul>
                    <TextLink href={localizePath(locale, `/projects/${skill.project}`)} icon="eye">
                      {`${locale === "es" ? "Ver" : "View"} ${skill.projectName}`}
                    </TextLink>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
