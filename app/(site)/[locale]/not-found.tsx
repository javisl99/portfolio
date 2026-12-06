"use client";

import { useParams } from "next/navigation";

import { PageIntro, TextLink } from "@/components/ui/portfolio";
import { defaultLocale, isLocale, localizePath } from "@/lib/i18n";

export default function NotFound() {
  const params = useParams<{ locale?: string }>();
  const locale = params.locale && isLocale(params.locale) ? params.locale : defaultLocale;
  const es = locale === "es";

  return (
    <div className="estrato-subpage">
      <PageIntro title={es ? "Página no encontrada" : "Page not found"} />
      <div className="estrato-section estrato-content-band">
        <div className="estrato-wrap">
          <TextLink href={localizePath(locale)}>{es ? "Volver al inicio" : "Back to home"}</TextLink>
        </div>
      </div>
    </div>
  );
}
