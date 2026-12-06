import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Activity, Braces, Network } from "lucide-react";
import Link from "next/link";

import { CvLink, ProjectList, TextLink } from "@/components/ui/portfolio";
import { portfolioCopy, skillGroups } from "@/data/portfolio";
import { siteCopy, siteSettings } from "@/data/site";
import { isLocale, localizePath } from "@/lib/i18n";
import { createMetadata, getPersonStructuredData, getWebsiteStructuredData } from "@/lib/metadata";
import { getFeaturedProjects } from "@/lib/projects";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { defaultTitle, defaultDescription, keywords } = siteCopy[locale].metadata;
  return createMetadata({ locale, title: defaultTitle, description: defaultDescription, keywords });
}

const capabilityIcons = [Braces, Network, Activity];

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const copy = portfolioCopy[locale];
  const projects = await getFeaturedProjects(locale);
  const capabilities = [skillGroups[0], skillGroups[1], skillGroups[3]];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getPersonStructuredData(locale)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getWebsiteStructuredData(locale)) }} />
      <section className="estrato-hero-band">
        <div className="estrato-wrap estrato-home-hero">
          <div>
            <h1>Backend <br className="estrato-desktop-break" />Software <br className="estrato-mobile-break" />Engineer</h1>
            <p>{copy.profile}</p>
            <div className="estrato-actions">
              <Link className="estrato-button estrato-primary" href={localizePath(locale, "/experience")}>{copy.experienceLink}</Link>
              <CvLink locale={locale} />
              <TextLink href={localizePath(locale, "/stack")} icon="eye">{copy.stackAction}</TextLink>
            </div>
          </div>
          <aside className="estrato-profile">
            <h2>{copy.focus}</h2>
            <dl>
              {copy.focusRows.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="estrato-section estrato-content-band" id="stack">
        <div className="estrato-wrap">
          <div className="estrato-section-heading">
            <h2>{copy.capabilities}</h2>
            <TextLink href={localizePath(locale, "/stack")} icon="eye">{copy.stackLink}</TextLink>
          </div>
          <div className="estrato-capabilities">
            {capabilities.map((skill, index) => {
              const Icon = capabilityIcons[index];
              return (
                <div data-skill={skill.id} key={skill.id}>
                  <Icon aria-hidden="true" size={22} />
                  <h3>{skill.id === "delivery" ? (locale === "es" ? "Producción y diagnóstico" : "Production and troubleshooting") : skill.title[locale]}</h3>
                  <p>{skill.id === "delivery" ? (locale === "es" ? "Análisis de incidencias con logs y SQL, pruebas locales y validación con QA y negocio." : "Investigating incidents with logs and SQL, testing locally, and validating changes with QA and business teams.") : skill.description[locale]}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="estrato-section estrato-support-band" id="projects">
        <div className="estrato-wrap">
          <div className="estrato-section-heading">
            <h2>{copy.selected}</h2>
            <TextLink href={localizePath(locale, "/projects")} icon="eye">{copy.allProjects}</TextLink>
          </div>
          <ProjectList locale={locale} projects={projects} />
        </div>
      </section>

      <section className="estrato-section estrato-contact-band" id="contact">
        <div className="estrato-wrap estrato-home-contact">
          <div>
            <h2>{copy.nav[4]}</h2>
            <p>{locale === "es" ? "Si buscas un perfil backend de Java e integraciones, escríbeme." : "If you’re looking for a Java backend engineer with experience in integrations, get in touch."}</p>
          </div>
          <a className="estrato-button estrato-primary" href={`mailto:${siteSettings.email}`}>{locale === "es" ? "Escríbeme" : "Email me"}</a>
        </div>
      </section>
    </>
  );
}
