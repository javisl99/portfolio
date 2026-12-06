import { Mail } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CvLink, PageIntro } from "@/components/ui/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/ui/social-icons";
import { portfolioCopy } from "@/data/portfolio";
import { siteCopy, siteSettings } from "@/data/site";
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
  const pageMeta = siteCopy[locale].metadata.pages.contact;

  return createMetadata({
    locale,
    title: pageMeta.title,
    description: pageMeta.description,
    keywords: pageMeta.keywords,
    path: "/contact",
  });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const es = locale === "es";
  const [mailbox, domain] = siteSettings.email.split("@");

  return (
    <div className="estrato-subpage">
      <PageIntro title={portfolioCopy[locale].nav[4]} intro={es
        ? "Si buscas un perfil backend de Java e integraciones, escríbeme."
        : "If you’re looking for a Java backend engineer with experience in integrations, get in touch."} />
      <div className="estrato-section estrato-content-band">
        <div className="estrato-wrap estrato-contact-layout">
          <a className="estrato-contact-card estrato-contact-email-card" href={`mailto:${siteSettings.email}`}>
            <span className="estrato-contact-icon"><Mail aria-hidden="true" size={23} /></span>
            <span className="estrato-contact-email-copy">
              <span>{es ? "Correo electrónico" : "Email"}</span>
              <strong>{mailbox}@<wbr />{domain}</strong>
            </span>
          </a>
          <div className="estrato-contact-options">
            <a className="estrato-contact-card estrato-contact-profile estrato-contact-linkedin" href={siteSettings.linkedin}>
              <span className="estrato-contact-icon"><LinkedinIcon width={20} height={20} /></span>
              <span>LinkedIn</span>
            </a>
            <a className="estrato-contact-card estrato-contact-profile" href={siteSettings.github}>
              <span className="estrato-contact-icon"><GithubIcon width={20} height={20} /></span>
              <span>GitHub</span>
            </a>
            <CvLink className="estrato-contact-card estrato-contact-download" locale={locale} />
          </div>
        </div>
      </div>
    </div>
  );
}
