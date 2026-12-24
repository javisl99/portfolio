import { renderSocialImage, socialImageAlt, socialImageContentType, socialImageSize } from "@/lib/social-image";
import { isLocale, defaultLocale } from "@/lib/i18n";

export const alt = socialImageAlt;
export const size = socialImageSize;
export const contentType = socialImageContentType;

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return renderSocialImage(isLocale(locale) ? locale : defaultLocale);
}
