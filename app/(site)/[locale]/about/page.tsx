import { ClipboardCheck, MapPin, MessagesSquare, SearchCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageIntro } from "@/components/ui/portfolio";
import { portfolioCopy } from "@/data/portfolio";
import { siteCopy, siteSettings } from "@/data/site";
import { isLocale, localizePath, type Locale } from "@/lib/i18n";
import { createMetadata, getProfilePageStructuredData } from "@/lib/metadata";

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
  const pageMeta = siteCopy[locale].metadata.pages.about;

  return createMetadata({
    locale,
    title: pageMeta.title,
    description: pageMeta.description,
    keywords: pageMeta.keywords,
    path: "/about",
  });
}

const workSteps = [
  {
    Icon: MessagesSquare,
    title: { es: "Entender el flujo", en: "Understand the workflow" },
    description: {
      es: "Reviso cómo funciona el flujo, qué datos intervienen y qué riesgo tiene cambiarlo. Con negocio y cliente aclaro el comportamiento esperado.",
      en: "I review how the workflow runs, which data it uses, and what a change could affect. I agree on the expected behaviour with business teams and clients.",
    },
  },
  {
    Icon: SearchCheck,
    title: { es: "Investigar y decidir", en: "Investigate and decide" },
    description: {
      es: "Intento reproducir la incidencia y contrasto las hipótesis con logs y datos. Comparto los hallazgos con el equipo y los uso para elegir un cambio que podamos mantener.",
      en: "I try to reproduce the issue and check my hypotheses against logs and data. I share the findings with the team and use them to choose a change we can maintain.",
    },
  },
  {
    Icon: ClipboardCheck,
    title: { es: "Validar el cambio con QA", en: "Validate the change with QA" },
    description: {
      es: "Con QA acordamos qué escenarios probar y comprobamos tanto el comportamiento esperado como los flujos existentes que puede afectar el cambio.",
      en: "I work with QA to agree on test scenarios and check both the expected behaviour and the existing workflows the change could affect.",
    },
  },
];

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const es = locale === "es";
  const copy = portfolioCopy[locale];

  return (
    <div className="estrato-subpage estrato-about-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getProfilePageStructuredData(locale)) }} />
      <PageIntro
        actions={<Link className="estrato-button estrato-primary estrato-about-contact" href={localizePath(locale, "/contact")}>{copy.nav[4]}</Link>}
        intro={es
          ? "Me interesa entender cómo una decisión de código afecta al funcionamiento diario de un producto. Trabajo con negocio y QA para que los cambios sean claros y se puedan comprobar."
          : "I care about how decisions in code affect the way a product works day to day. I work with business teams and QA so that changes are clear and can be verified."}
        title={copy.nav[3]}
      >
        <div className="estrato-about-signature">
          <strong>{siteSettings.name}</strong>
          <span>{siteSettings.schemaRole}</span>
          <span className="estrato-about-location"><MapPin aria-hidden="true" size={16} />{siteSettings.location[locale]}</span>
        </div>
      </PageIntro>

      <div className="estrato-section estrato-content-band">
        <div className="estrato-wrap estrato-about-layout">
          <section aria-labelledby="about-work" className="estrato-about-work">
            <h2 id="about-work">{es ? "Cómo trabajo" : "How I work"}</h2>
            <ol>
              {workSteps.map(({ Icon, title, description }) => (
                <li key={title.en}>
                  <span className="estrato-about-step-icon"><Icon aria-hidden="true" size={21} /></span>
                  <div>
                    <h3>{title[locale]}</h3>
                    <p>{description[locale]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <aside aria-labelledby="about-ai" className="estrato-about-note">
            <h2 id="about-ai">{es ? "IA como apoyo" : "How I use AI"}</h2>
            <p>{es
              ? "Uso IA para orientarme en bases de código y explorar hipótesis. Reviso los cambios, compruebo que cumplen los requisitos y ejecuto pruebas locales antes de pasarlos a QA."
              : "I use AI to navigate codebases and explore hypotheses. I review changes myself, check them against the requirements, and run local tests before handing them over to QA."}</p>
          </aside>
        </div>
      </div>
    </div>
  );
}
