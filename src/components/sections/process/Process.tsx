"use client";

import { useState } from "react";
import { SERVICES } from "@/data/shared/services";
import { SERVICE_PROCESSES, SERVICE_PROCESS_LABELS, PROCESS_COPY } from "@/data/shared/process";
import { ProcessSteps } from "@/components/sections/process/ProcessSteps";

/**
 * The service tabs above the process list (home and Services pages). Light theme is the base, `dark:` the dark values.
 * On phones the tabs become one swipeable row that runs out to the page edges.
 */
export function Process() {
  const [activeService, setActiveService] = useState(SERVICES[0].slug);
  const steps = SERVICE_PROCESSES[activeService] ?? SERVICE_PROCESSES["web-analytics-tracking"];

  return (
    <div className="mt-10 w-full">
      <div
        className="flex flex-wrap gap-[0.55rem] pb-6 max-sm:-mx-(--page-gutter) max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:px-(--page-gutter) max-sm:pb-4 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden"
        role="group"
        aria-label={PROCESS_COPY.groupLabel}
      >
        {SERVICES.map((service) => (
          <button
            key={service.slug}
            type="button"
            aria-pressed={activeService === service.slug}
            onClick={() => setActiveService(service.slug)}
            className="min-h-11 rounded-full border border-border bg-card px-[1.1rem] py-[0.7rem] text-[0.82rem] font-bold text-muted-foreground transition-[color,background-color,border-color,transform] motion-fast hover:-translate-y-px hover:border-(--pick-border-hover) hover:bg-(--pick-bg-hover) hover:text-(--pick-fg) aria-pressed:border-(--pick-border) aria-pressed:bg-accent aria-pressed:text-(--pick-fg) aria-pressed:shadow-[0_6px_18px_-14px_var(--pick-shadow)] motion-reduce:transition-none max-sm:flex-none dark:border-border/82 dark:bg-card/76 dark:hover:border-[color-mix(in_oklab,var(--signal)_48%,var(--border))] dark:hover:bg-card/76 dark:hover:text-foreground dark:aria-pressed:border-signal dark:aria-pressed:bg-signal dark:aria-pressed:text-signal-foreground dark:aria-pressed:shadow-[0_7px_22px_-15px_color-mix(in_oklab,var(--signal)_85%,transparent)]"
          >
            {SERVICE_PROCESS_LABELS[service.slug] ?? service.title}
          </button>
        ))}
      </div>
      <ProcessSteps steps={steps} keyPrefix={activeService} live />
    </div>
  );
}
