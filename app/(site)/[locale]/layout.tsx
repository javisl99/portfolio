import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { inter, manrope, spaceGrotesk } from "@/lib/fonts";

import "../../globals.css";
import "../../estrato.css";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Footer } from "@/components/layout/footer";
import { PageContent } from "@/components/layout/page-content";
import { PortfolioHeader } from "@/components/layout/portfolio-header";
import { siteCopy } from "@/data/site";
import { createMetadata } from "@/lib/metadata";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { restorePortfolioTheme } from "@/lib/portfolio-theme";

export const viewport: Viewport = {
  themeColor: "#F7F6F2",
};

const shouldRenderSpeedInsights = process.env.VERCEL === "1";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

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
  const copy = siteCopy[locale];

  return createMetadata({
    locale,
    title: copy.metadata.defaultTitle,
    description: copy.metadata.defaultDescription,
    keywords: copy.metadata.keywords,
  });
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  return (
    <html className={`${inter.variable} ${manrope.variable} ${spaceGrotesk.variable}`} lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restorePortfolioTheme }} />
      </head>
      <body className="estrato">
        <PortfolioHeader locale={locale} />
        <PageContent>{children}</PageContent>
        <Footer locale={locale} />
        {shouldRenderSpeedInsights ? <Analytics /> : null}
        {shouldRenderSpeedInsights ? <SpeedInsights /> : null}
      </body>
    </html>
  );
}
