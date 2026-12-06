import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { createMetadata } from "@/lib/metadata";
import { isLocale, localizePath, type Locale } from "@/lib/i18n";

const palette = [
  { name: { es: "Casi negro", en: "Near black" }, hex: "#08090D", role: { es: "Fondo principal", en: "Primary background" }, color: "#08090d" },
  { name: { es: "Azul profundo", en: "Deep navy" }, hex: "#0F172A", role: { es: "Superficies", en: "Surfaces" }, color: "#0f172a" },
  { name: { es: "Índigo", en: "Indigo" }, hex: "#6366F1", role: { es: "Acento de marca", en: "Brand accent" }, color: "#6366f1" },
  { name: { es: "Cian eléctrico", en: "Electric cyan" }, hex: "#38BDF8", role: { es: "Acento secundario", en: "Secondary accent" }, color: "#38bdf8" },
  { name: { es: "Blanco frío", en: "Cool white" }, hex: "#F3F7FF", role: { es: "Texto principal", en: "Primary text" }, color: "#f3f7ff" },
  { name: { es: "Pizarra", en: "Slate" }, hex: "#94A3B8", role: { es: "Texto secundario", en: "Secondary text" }, color: "#94a3b8" },
] as const;

const usageRules = {
  es: [
    "Usar el lockup completo como firma principal en portfolio, CV y cabeceras.",
    "Usar el icono solo cuando el espacio no permita leer el nombre.",
    "Mantener el logo sobre fondos oscuros y con contraste suficiente.",
    "No recolorear, deformar, girar ni reconstruir el símbolo.",
  ],
  en: [
    "Use the full lockup as the primary signature across the portfolio, CV, and headers.",
    "Use the icon alone only when the available space cannot carry the name.",
    "Keep the logo on dark backgrounds with enough contrast around it.",
    "Do not recolor, distort, rotate, or rebuild the symbol.",
  ],
} as const;

function ExistingLogo({ alt, className, icon = false, size }: { alt: string; className?: string; icon?: boolean; size?: number }) {
  return (
    <>
      {/* These public SVGs are the existing project logo assets and remain the source of truth. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt={alt}
        className={className}
        decoding="async"
        draggable="false"
        height={icon ? size ?? 40 : 64}
        loading="lazy"
        src={icon ? "/favicon.svg" : "/logo.svg"}
        width={icon ? size ?? 40 : 440}
      />
    </>
  );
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

  return createMetadata({
    locale,
    title: locale === "es" ? "Sistema de marca | Javier Sánchez Lancha" : "Brand system | Javier Sánchez Lancha",
    description:
      locale === "es"
        ? "Sistema visual de la marca personal de Javier Sánchez Lancha: logo, color, tipografía y usos."
        : "Visual system for Javier Sánchez Lancha's personal brand: logo, color, typography, and usage.",
    path: "/brand",
  });
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const isSpanish = locale === "es";

  return (
    <div className="legacy-brand">
      <section className="relative overflow-hidden pb-12 pt-8 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_12%_0%,rgba(99,102,241,0.2),transparent_38%),radial-gradient(circle_at_92%_12%,rgba(56,189,248,0.12),transparent_32%)]" />
        <Container className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(28rem,0.95fr)] lg:gap-14">
            <div className="space-y-6">
              <div className="flex items-center gap-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-indigo-400">
                <span className="h-px w-8 bg-indigo-400/70" />
                <span>{isSpanish ? "Sistema de marca / 01" : "Brand system / 01"}</span>
              </div>
              <div className="space-y-4">
                <h1 className="max-w-3xl font-display text-4xl font-black leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
                  <span className="text-gradient-silver">{isSpanish ? "Una identidad que piensa en sistemas." : "An identity that thinks in systems."}</span>
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {isSpanish
                    ? "Una base visual oscura, precisa y reconocible para presentar el trabajo de Javier Sánchez Lancha con la misma claridad que sus sistemas backend."
                    : "A dark, precise, and recognizable visual foundation for presenting Javier Sánchez Lancha’s work with the same clarity as his backend systems."}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(isSpanish ? ["Calma técnica", "Sistemas reales", "Impacto humano"] : ["Calm expertise", "Real systems", "Human impact"]).map((label) => (
                  <span className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-indigo-200" key={label}>
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-gradient-to-b from-[#14192b]/90 to-[#0b0e1a]/98 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_28px_70px_-32px_rgba(0,0,0,0.95)] sm:p-4">
              <div className="flex items-center justify-between px-3 pb-3 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-slate-500 sm:px-5">
                <span>{isSpanish ? "Asset principal" : "Primary asset"}</span>
                <span className="text-indigo-300/80">{isSpanish ? "Lockup real" : "Existing lockup"}</span>
              </div>
              <div className="flex min-h-52 items-center justify-center rounded-[1.25rem] border border-white/8 bg-[#08090d] px-5 py-10 sm:min-h-64 sm:px-10">
                <ExistingLogo alt={isSpanish ? "Logo de Javier Sánchez Lancha" : "Javier Sánchez Lancha logo"} className="h-auto w-full max-w-[31rem]" />
              </div>
              <div className="grid gap-2 px-3 pt-3 sm:grid-cols-3 sm:px-5">
                {(isSpanish ? ["Logo existente", "No rediseñar", "Usar con aire"] : ["Existing logo", "Do not redesign", "Give it room"]).map((label, index) => (
                  <div className="flex items-center gap-2 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-slate-500" key={label}>
                    <span className="text-indigo-300">0{index + 1}</span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section
        description={
          isSpanish
            ? "El logo que ya existe en el proyecto se mantiene como la firma central. El resto del sistema trabaja para darle consistencia y espacio."
            : "The logo already present in the project remains the central signature. The rest of the system gives it consistency and room to work."
        }
        eyebrow={isSpanish ? "Núcleo visual" : "Visual core"}
        title={isSpanish ? "Un logo, dos escalas de uso" : "One logo, two usage scales"}
      >
        <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
          <article className="overflow-hidden rounded-[1.6rem] border border-white/8 bg-gradient-to-b from-[#14192b]/85 to-[#0b0e1a]/98 p-5 shadow-soft sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-indigo-400">01 / Lockup</p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">{isSpanish ? "Firma principal" : "Primary signature"}</h3>
              </div>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-emerald-300">
                {isSpanish ? "Aprobado" : "Approved"}
              </span>
            </div>
            <div className="mt-8 flex min-h-48 items-center justify-center rounded-2xl border border-white/8 bg-[#08090d] px-5 py-8 sm:min-h-56 sm:px-10">
              <ExistingLogo alt={isSpanish ? "Lockup principal de la marca" : "Primary brand lockup"} className="h-auto w-full max-w-[34rem]" />
            </div>
            <p className="mt-4 max-w-xl font-mono text-xs leading-6 text-slate-500">
              {isSpanish ? "Portfolio · CV · LinkedIn · cabeceras de proyectos" : "Portfolio · CV · LinkedIn · project headers"}
            </p>
          </article>

          <article className="rounded-[1.6rem] border border-white/8 bg-gradient-to-b from-[#14192b]/85 to-[#0b0e1a]/98 p-5 shadow-soft sm:p-7">
            <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-indigo-400">02 / Mark</p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">{isSpanish ? "Símbolo" : "Standalone mark"}</h3>
            <div className="mt-8 flex min-h-48 items-center justify-center rounded-2xl border border-white/8 bg-[#08090d] p-6 sm:min-h-56">
              <ExistingLogo alt={isSpanish ? "Icono de la marca" : "Brand icon"} className="h-28 w-28 sm:h-36 sm:w-36" icon />
            </div>
            <div className="mt-4 flex items-end justify-between gap-3">
              {[
                { label: "64 × 64", size: 64, className: "h-16 w-16" },
                { label: "32 × 32", size: 32, className: "h-8 w-8" },
                { label: "16 × 16", size: 16, className: "h-4 w-4" },
              ].map((item) => (
                <div className="flex flex-1 flex-col items-center gap-2" key={item.label}>
                  <ExistingLogo alt="" className={item.className} icon size={item.size} />
                  <span className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-slate-500">{item.label}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </Section>

      <Section
        description={
          isSpanish
            ? "El espacio de protección evita que el símbolo pierda presencia junto a texto, iconos o elementos de otras marcas."
            : "Clear space protects the symbol's presence when it appears next to text, icons, or other brands."
        }
        eyebrow={isSpanish ? "Regla de uso" : "Usage rule"}
        title={isSpanish ? "Deja respirar al logo" : "Give the logo room to breathe"}
      >
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[1.6rem] border border-white/8 bg-gradient-to-b from-[#14192b]/85 to-[#0b0e1a]/98 p-5 shadow-soft sm:p-8">
            <div className="relative flex min-h-72 items-center justify-center overflow-hidden rounded-2xl border border-dashed border-indigo-300/35 bg-[#08090d] px-8 py-12 sm:min-h-80">
              <span className="pointer-events-none absolute inset-x-8 top-8 border-t border-indigo-300/25" />
              <span className="pointer-events-none absolute inset-x-8 bottom-8 border-t border-indigo-300/25" />
              <span className="pointer-events-none absolute inset-y-8 left-8 border-l border-indigo-300/25" />
              <span className="pointer-events-none absolute inset-y-8 right-8 border-l border-indigo-300/25" />
              <span className="absolute left-10 top-10 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-indigo-300">x</span>
              <span className="absolute right-10 top-10 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-indigo-300">x</span>
              <span className="absolute bottom-10 left-10 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-indigo-300">x</span>
              <span className="absolute bottom-10 right-10 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-indigo-300">x</span>
              <ExistingLogo alt={isSpanish ? "Logo con espacio de protección" : "Logo with clear space"} className="relative z-10 h-auto w-full max-w-[27rem]" />
            </div>
            <p className="mt-4 font-mono text-[0.68rem] leading-6 text-slate-500">
              {isSpanish ? "Referencia: reserva alrededor del lockup equivalente a la altura del icono." : "Reference: keep a reserve around the lockup equal to the icon height."}
            </p>
          </div>

          <div className="rounded-[1.6rem] border border-white/8 bg-gradient-to-b from-[#14192b]/85 to-[#0b0e1a]/98 p-5 shadow-soft sm:p-8">
            <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-indigo-400">{isSpanish ? "Checklist" : "Checklist"}</p>
            <ul className="mt-6 space-y-4">
              {usageRules[locale].map((rule, index) => (
                <li className="flex gap-3 text-sm leading-6 text-slate-300" key={rule}>
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-indigo-400/25 bg-indigo-500/10 font-mono text-[0.62rem] font-bold text-indigo-200">0{index + 1}</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section
        description={
          isSpanish
            ? "La paleta conserva los tokens que ya hacen reconocible el portfolio y los convierte en reglas reutilizables fuera de la web."
            : "The palette keeps the tokens that already make the portfolio recognizable and turns them into reusable rules beyond the website."
        }
        eyebrow={isSpanish ? "Color" : "Color"}
        title={isSpanish ? "Oscuro, eléctrico, legible" : "Dark, electric, legible"}
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {palette.map((item) => (
            <article className="overflow-hidden rounded-2xl border border-white/8 bg-[#0b0e1a]/90 shadow-soft" key={item.hex}>
              <div className="h-24 border-b border-white/10" style={{ backgroundColor: item.color }} />
              <div className="space-y-1 p-3">
                <p className="font-display text-sm font-bold text-white">{item.name[locale]}</p>
                <p className="font-mono text-[0.66rem] font-semibold tracking-[0.12em] text-indigo-300">{item.hex}</p>
                <p className="pt-1 text-xs leading-5 text-slate-500">{item.role[locale]}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        description={
          isSpanish
            ? "Dos familias, dos trabajos: una para explicar y otra para señalar con precisión."
            : "Two families, two jobs: one to explain and one to signal with precision."
        }
        eyebrow={isSpanish ? "Tipografía" : "Typography"}
        title={isSpanish ? "Claridad en dos voces" : "Clarity in two voices"}
      >
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-[1.6rem] border border-white/8 bg-gradient-to-b from-[#14192b]/85 to-[#0b0e1a]/98 p-6 shadow-soft sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-indigo-400">Display</p>
              <span className="font-mono text-[0.65rem] text-slate-500">Space Grotesk</span>
            </div>
            <p className="mt-8 font-display text-5xl font-black tracking-tight text-white sm:text-6xl">Aa</p>
            <p className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">{isSpanish ? "Sistemas que duran" : "Systems that last"}</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
              {isSpanish ? "Nombres, titulares y mensajes que necesitan presencia sin perder legibilidad." : "Names, headings, and messages that need presence without losing readability."}
            </p>
          </article>

          <article className="rounded-[1.6rem] border border-white/8 bg-gradient-to-b from-[#14192b]/85 to-[#0b0e1a]/98 p-6 shadow-soft sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-cyan-300">Technical</p>
              <span className="font-mono text-[0.65rem] text-slate-500">IBM Plex Mono</span>
            </div>
            <p className="mt-8 font-mono text-5xl tracking-tight text-slate-100 sm:text-6xl">Aa</p>
            <p className="mt-5 font-mono text-lg leading-8 text-cyan-200">{"> reliableSystems();"}</p>
            <p className="mt-3 max-w-md font-mono text-xs leading-6 text-slate-400">
              {isSpanish ? "Etiquetas, metadatos y pequeños acentos que sitúan el contenido." : "Labels, metadata, and small accents that give content its context."}
            </p>
          </article>
        </div>
      </Section>

      <section className="pb-16 pt-2 sm:pb-24 sm:pt-4">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#08090d] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_28px_70px_-32px_rgba(0,0,0,0.95)] sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute inset-0 tech-grid-bg opacity-50" />
            <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="relative grid items-end gap-10 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-indigo-400">{isSpanish ? "Aplicación / 01" : "Application / 01"}</p>
                <h2 className="mt-3 max-w-2xl font-display text-3xl font-black tracking-tight text-white sm:text-5xl">
                  {isSpanish ? "La misma firma. Más contextos." : "The same signature. More contexts."}
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
                  {isSpanish
                    ? "Una cabecera de LinkedIn, una portada de CV o un caso de estudio deben sentirse parte del mismo sistema, sin competir con el logo."
                    : "A LinkedIn header, CV cover, or case study should feel part of the same system without competing with the logo."}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#14192b]/90 to-[#0b0e1a]/98 p-5 shadow-soft sm:min-w-[26rem] sm:p-7">
                <ExistingLogo alt={isSpanish ? "Logo en una aplicación de marca" : "Logo in a brand application"} className="h-auto w-full" />
                <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  <span>{isSpanish ? "Build · Scale · Reliable" : "Build · Scale · Reliable"}</span>
                  <span className="text-cyan-300">{isSpanish ? "Sevilla / Remote" : "Seville / Remote"}</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-10 sm:pb-16">
        <Container>
          <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-5 rounded-[1.6rem] border border-white/8 bg-white/[0.025] p-6 text-center sm:flex-row sm:text-left sm:p-8">
            <div>
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-indigo-400">{isSpanish ? "Siguiente paso" : "Next step"}</p>
              <p className="mt-2 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">{isSpanish ? "Llevar el sistema a cada punto de contacto." : "Carry the system into every touchpoint."}</p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <ButtonLink href={localizePath(locale, "/contact")} variant="primary">
                {isSpanish ? "Contactar" : "Contact"}
              </ButtonLink>
              <ButtonLink href={localizePath(locale, "/")} variant="secondary">
                {isSpanish ? "Volver al portfolio" : "Back to portfolio"}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
