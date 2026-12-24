"use client";

import { useState, type KeyboardEvent } from "react";
import { Activity, ArrowRight, Code2, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";

interface BackendTelemetryWidgetProps {
  locale: Locale;
}

const tabs = ["profile", "evidence", "cases"] as const;
type Tab = (typeof tabs)[number];

const evidence = [
  {
    title: { es: "Procesamiento por lotes", en: "Batch processing" },
    body: { es: "Exportación de publicaciones en lotes configurables de 1.000 registros.", en: "Publication exports in configurable batches of 1,000 records." },
    result: { es: "Unos 600.000 registros en 35 minutos en QA.", en: "About 600,000 records in 35 minutes in QA." },
  },
  {
    title: { es: "Histórico de comercialización", en: "Time-on-market history" },
    body: { es: "Servicios, DAO, persistencia y cálculos programados.", en: "Services, DAOs, persistence and scheduled calculations." },
    result: { es: "Exportación de métricas a ERP y BI.", en: "Metrics exported to ERP and BI." },
  },
  {
    title: { es: "Registro de clientes", en: "Customer registration" },
    body: { es: "Endpoints REST, elegibilidad, caducidad y estados en dos portales.", en: "REST endpoints, eligibility, expiry and states across two portals." },
    result: { es: "Notificaciones e informes del flujo.", en: "Workflow notifications and reporting." },
  },
  {
    title: { es: "Integraciones", en: "Integrations" },
    body: { es: "REST, SOAP, exportaciones paginadas y callbacks.", en: "REST, SOAP, paginated exports and callbacks." },
    result: { es: "Corrección de discrepancias de precios entre sistemas.", en: "Cross-system pricing discrepancies corrected." },
  },
  {
    title: { es: "Diagnóstico y seguridad", en: "Troubleshooting and security" },
    body: { es: "Investigación con logs, Kibana, SQL y FlexibleSearch.", en: "Investigation with logs, Kibana, SQL and FlexibleSearch." },
    result: { es: "Una corrección de seguridad de API superó la validación posterior.", en: "An API security fix passed subsequent validation." },
  },
];

export function BackendTelemetryWidget({ locale }: BackendTelemetryWidgetProps) {
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [selectedEvidence, setSelectedEvidence] = useState(0);
  const tabLabels = { profile: "Profile.json", evidence: locale === "es" ? "Evidencias" : "Evidence", cases: locale === "es" ? "Casos" : "Cases" };
  const icons = { profile: Code2, evidence: Activity, cases: Terminal };
  const item = evidence[selectedEvidence];

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const currentIndex = tabs.indexOf(activeTab);
    let nextIndex: number;

    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex + tabs.length - 1) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;

    event.preventDefault();
    setActiveTab(tabs[nextIndex]);
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIndex]?.focus();
  }

  return (
    <aside
      aria-label={locale === "es" ? "Perfil técnico backend" : "Backend technical profile"}
      className="relative min-w-0 overflow-hidden rounded-[1.6rem] border border-white/10 bg-gradient-to-b from-[#14192b]/95 via-[#0f1322]/98 to-[#090c16] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_30px_70px_-30px_rgba(0,0,0,0.95)]"
    >
      {/* Top Window Bar */}
      <div className="flex items-center justify-between border-b border-white/8 bg-white/[0.03] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ef4444]/80" />
          <span className="h-3 w-3 rounded-full bg-[#eab308]/80" />
          <span className="h-3 w-3 rounded-full bg-[#22c55e]/80" />
          <span className="ml-2 font-mono text-[0.72rem] font-semibold text-slate-400">javisl99@core-backend:~</span>
        </div>
        <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-emerald-400">
          {locale === "es" ? "Perfil" : "Profile"}
        </span>
      </div>

      {/* Tabs Navigation */}
      <div aria-label={locale === "es" ? "Vistas del perfil" : "Profile views"} className="border-b border-white/8 bg-white/[0.015] px-2 pt-2 sm:px-4" onKeyDown={handleTabKeyDown} role="tablist">
        <div className="flex w-full gap-1">
          {tabs.map((tab) => {
            const Icon = icons[tab];

            return (
              <button
                aria-controls={tab + "-panel"}
                aria-selected={activeTab === tab}
                className={cn(
                  "flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-t-lg px-2 py-2 font-mono text-[0.68rem] font-semibold transition sm:gap-2 sm:px-3 sm:text-xs",
                  activeTab === tab ? "border-b-2 border-indigo-400 bg-white/[0.06] text-white" : "text-slate-400 hover:bg-white/[0.03] hover:text-slate-200",
                )}
                id={tab + "-tab"}
                key={tab}
                onClick={() => setActiveTab(tab)}
                role="tab"
                tabIndex={activeTab === tab ? 0 : -1}
                type="button"
              >
                <Icon className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
                <span className="whitespace-nowrap">{tabLabels[tab]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content Panels */}
      <div className="min-w-0 overflow-x-hidden p-4 sm:p-5">
        <div aria-labelledby="profile-tab" className="space-y-3 font-mono text-[0.76rem] leading-relaxed" hidden={activeTab !== "profile"} id="profile-panel" role="tabpanel" tabIndex={0}>
          <div className="space-y-1 rounded-xl border border-white/6 bg-black/40 p-3.5 text-slate-300">
            <p className="text-slate-400">{'{'}</p>
            <p className="pl-4"><span className="text-indigo-400">&quot;engineer&quot;</span>: <span className="text-emerald-300">&quot;Javier Sánchez Lancha&quot;</span>,</p>
            <p className="pl-4"><span className="text-indigo-400">&quot;role&quot;</span>: <span className="text-emerald-300">&quot;Backend Software Engineer&quot;</span>,</p>
            <p className="pl-4"><span className="text-indigo-400">&quot;coreStack&quot;</span>: <span className="text-sky-300">&quot;Java 17, Spring Framework, Spring MVC&quot;</span>,</p>
            <p className="pl-4"><span className="text-indigo-400">&quot;specialization&quot;</span>: <span className="text-sky-300">&quot;SAP Commerce Cloud&quot;</span>,</p>
            <p className="pl-4"><span className="text-indigo-400">&quot;integrations&quot;</span>: <span className="text-emerald-300">&quot;REST, SOAP&quot;</span>,</p>
            <p className="pl-4"><span className="text-indigo-400">&quot;jobs&quot;</span>: <span className="text-emerald-300">&quot;CronJobs, batch processing&quot;</span>,</p>
            <p className="pl-4"><span className="text-indigo-400">&quot;data&quot;</span>: <span className="text-emerald-300">&quot;SQL, FlexibleSearch&quot;</span></p>
            <p className="text-slate-400">{'}'}</p>
          </div>
          <p className="text-slate-400">{locale === "es" ? "Especialización en plataformas de comercio y backend en producción." : "Specialized in commerce platforms and production backend work."}</p>
        </div>

        <div aria-labelledby="evidence-tab" className="space-y-3" hidden={activeTab !== "evidence"} id="evidence-panel" role="tabpanel" tabIndex={0}>
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-300">BuildingCenter</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {evidence.slice(0, 4).map((entry) => (
              <div className="rounded-xl border border-white/6 bg-black/40 p-3" key={entry.title.en}>
                <p className="text-sm font-bold text-white">{entry.title[locale]}</p>
                <p className="mt-1 text-xs leading-5 text-slate-300">{entry.body[locale]}</p>
              </div>
            ))}
          </div>
          <p className="text-xs leading-5 text-slate-300">{evidence[4].body[locale]}</p>
        </div>

        <div aria-labelledby="cases-tab" className="space-y-3" hidden={activeTab !== "cases"} id="cases-panel" role="tabpanel" tabIndex={0}>
          <div className="rounded-xl border border-white/6 bg-black/40 p-3.5" aria-live="polite">
            <p className="font-mono text-xs text-indigo-300">{String(selectedEvidence + 1).padStart(2, "0")} / {String(evidence.length).padStart(2, "0")}</p>
            <h3 className="mt-2 text-base font-bold text-white">{item.title[locale]}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">{item.body[locale]}</p>
            <p className="mt-2 text-sm leading-6 text-emerald-300">{item.result[locale]}</p>
          </div>
          <button
            className="flex items-center gap-1.5 rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-3 py-1.5 text-xs font-bold text-indigo-300 transition hover:bg-indigo-500/25 hover:text-white"
            onClick={() => setSelectedEvidence((selectedEvidence + 1) % evidence.length)}
            type="button"
          >
            {locale === "es" ? "Siguiente caso" : "Next case"} <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </aside>
  );
}
