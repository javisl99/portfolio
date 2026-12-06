import Image from "next/image";

import { InfoDisclaimer } from "@/components/ui/info-disclaimer";

interface ProjectShowcaseProps {
  locale: "es" | "en";
}

const copy = {
  es: {
    label: "Recorrido de producto",
    title: "Un pago confirmado, visible en todo el flujo",
    description:
      "La vista de escritorio conserva el contexto de la lista y abre el detalle del cobro. En móvil, la misma información se reorganiza para priorizar lectura y acciones.",
    desktopAlt: "Detalle de un pago completado en Flecha Extreme en escritorio",
    mobileAlt: "Detalle de un pago completado en Flecha Extreme en móvil",
    note: "Datos ficticios preparados para esta demostración.",
  },
  en: {
    label: "Product walkthrough",
    title: "A confirmed payment, visible across the workflow",
    description:
      "The desktop view keeps the payment list in context while opening the transaction detail. On mobile, the same information is reorganized around readability and actions.",
    desktopAlt: "Completed payment detail in Flecha Extreme on desktop",
    mobileAlt: "Completed payment detail in Flecha Extreme on mobile",
    note: "Fictitious data prepared for this demonstration.",
  },
} as const;

export function ProjectShowcase({ locale }: ProjectShowcaseProps) {
  const content = copy[locale];

  return (
    <figure className="my-10 overflow-hidden rounded-lg border border-line bg-surface p-4 sm:p-6">
      <figcaption className="mb-5 sm:max-w-2xl">
        <p className="text-xs font-semibold text-accent">
          {content.label}
        </p>
        <h3 className="mt-2 text-xl font-black tracking-tight text-ink sm:text-2xl">{content.title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted sm:text-base sm:leading-7">{content.description}</p>
      </figcaption>

      <div className="relative grid gap-5 pb-8 lg:block lg:pr-[17%] lg:pb-10">
        <a
          className="block cursor-zoom-in overflow-hidden rounded-[1.2rem] border border-white/10 bg-slate-950 shadow-2xl"
          href="/images/projects/flecha-extreme/payments-desktop.png"
          rel="noreferrer"
          target="_blank"
        >
          <Image
            alt={content.desktopAlt}
            className="h-auto w-full"
            height={960}
            loading="eager"
            sizes="(min-width: 1300px) 930px, (min-width: 1024px) 72vw, 90vw"
            src="/images/projects/flecha-extreme/payments-desktop.png"
            width={1440}
          />
        </a>

        <a
          className="mx-auto block w-full max-w-[17rem] cursor-zoom-in overflow-hidden rounded-[1.35rem] border border-white/15 bg-slate-950 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.95)] lg:absolute lg:-bottom-1 lg:right-0 lg:w-[23%] lg:max-w-none"
          href="/images/projects/flecha-extreme/payments-mobile.png"
          rel="noreferrer"
          target="_blank"
        >
          <Image
            alt={content.mobileAlt}
            className="h-auto w-full"
            height={844}
            sizes="(min-width: 1300px) 270px, (min-width: 1024px) 21vw, (min-width: 375px) 272px, 80vw"
            src="/images/projects/flecha-extreme/payments-mobile.png"
            width={390}
          />
        </a>
      </div>

      <div className="mt-4 border-t border-line pt-3.5">
        <InfoDisclaimer>{content.note}</InfoDisclaimer>
      </div>
    </figure>
  );
}
