import { getCvFilePath } from "@/lib/cv";
import { isLocale } from "@/lib/i18n";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(null, {
    status: 308,
    headers: { Location: getCvFilePath(locale) },
  });
}
