import { Activity, ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUpRight, Boxes, Braces, Database, Eye, EyeClosed, List, ShoppingCart } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { portfolioCopy, projectOrder, projectSlugs, projectTeasers } from "@/data/portfolio";
import { getCvDownloadName, getCvFilePath } from "@/lib/cv";
import { localizePath, type Locale } from "@/lib/i18n";
import type { ProjectSummary } from "@/lib/projects";

export function CvLink({ locale, className = "estrato-button" }: { locale: Locale; className?: string }) {
  return (
    <a className={className} download={getCvDownloadName(locale)} href={getCvFilePath(locale)}>
      <ArrowDownToLine aria-hidden="true" size={17} />{portfolioCopy[locale].cv}
    </a>
  );
}

interface PageIntroProps {
  title: string;
  intro?: string;
  backLink?: { href: string; label: string };
  actions?: ReactNode;
  children?: ReactNode;
}

export function PageIntro({ title, intro, backLink, actions, children }: PageIntroProps) {
  return (
    <header className="estrato-page-heading">
      <div className="estrato-wrap">
        {backLink && (
          <Link className="estrato-text-link estrato-back-link" href={backLink.href}>
            <ArrowLeft aria-hidden="true" size={17} />{backLink.label}
          </Link>
        )}
        <div className="estrato-page-intro">
          <div>
            <h1>{title}</h1>
            {intro && <p>{intro}</p>}
            {actions}
          </div>
          {children}
        </div>
      </div>
    </header>
  );
}

export function TextLink({ href, children, icon = "arrow" }: { href: string; children: ReactNode; icon?: "arrow" | "eye" }) {
  return (
    <Link className="estrato-text-link" href={href}>
      {children}
      {icon === "eye" ? (
        <span aria-hidden="true" className="estrato-link-eye">
          <EyeClosed className="estrato-link-eye-closed" size={17} />
          <Eye className="estrato-link-eye-open" size={17} />
        </span>
      ) : <ArrowRight aria-hidden="true" size={17} />}
    </Link>
  );
}

const projectDiagrams = {
  [projectSlugs.buildingCenter]: [
    { icon: Activity, label: { es: "Logs", en: "Logs" } },
    { icon: Braces, label: { es: "Aplicación", en: "Application" } },
    { icon: Database, label: { es: "Datos", en: "Data" } },
  ],
  [projectSlugs.claro]: [
    { icon: ShoppingCart, label: { es: "Compra", en: "Checkout" } },
    { icon: List, label: { es: "Precios", en: "Pricing" } },
    { icon: Boxes, label: { es: "Stock", en: "Stock" } },
  ],
};

export function ProjectList({ locale, projects }: { locale: Locale; projects: ProjectSummary[] }) {
  const ordered = [...projects].sort((a, b) => projectOrder.findIndex((slug) => slug === a.slug) - projectOrder.findIndex((slug) => slug === b.slug));

  return (
    <ul className="estrato-project-list">
      {ordered.map((project) => {
        const [name] = project.title.split(": ");
        const personal = project.category === "personal";
        const buildingCenter = project.slug === projectSlugs.buildingCenter;
        const diagram = buildingCenter ? projectDiagrams[projectSlugs.buildingCenter]
          : project.slug === projectSlugs.claro ? projectDiagrams[projectSlugs.claro] : undefined;

        return (
          <li className={diagram ? "estrato-project-feature" : "estrato-project-compact"} key={project.slug}>
            <Link
              className={diagram ? "estrato-project-card" : "estrato-project-row"}
              data-ink={buildingCenter || undefined}
              data-project={project.slug}
              href={localizePath(locale, `/projects/${project.slug}`)}
            >
              <span className="estrato-project-name">
                <strong>{name}</strong>
                <span>{personal ? portfolioCopy[locale].personal : project.employer}</span>
              </span>
              <span className="estrato-project-description">{projectTeasers[project.slug]?.[locale] ?? project.summary}</span>
              {diagram && (
                <div aria-hidden="true" className="estrato-project-diagram">
                  <div className="estrato-diagram-nodes">
                    {diagram.map(({ icon: Icon, label }) => (
                      <span key={label.en}><Icon size={18} />{label[locale]}</span>
                    ))}
                  </div>
                </div>
              )}
              {diagram && <span className="estrato-project-stack">{project.stack.slice(0, 3).join(" · ")}</span>}
              <span className="estrato-project-arrow"><ArrowUpRight aria-hidden="true" size={19} /></span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
