import type { Locale } from "@/lib/i18n";

export const cvFileByLocale: Record<Locale, string> = {
  es: "/cv/Javier_Sanchez_Lancha_Master_CV_ES.pdf",
  en: "/cv/Javier_Sanchez_Lancha_Master_CV_EN.pdf",
};

export function getCvFilePath(locale: Locale) {
  return cvFileByLocale[locale];
}

export function getCvDownloadName(locale: Locale) {
  return getCvFilePath(locale).split("/").pop() ?? "Javier_Sanchez_Lancha_Master_CV.pdf";
}
