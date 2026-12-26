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
            className="min-h-11 rounded-full border border-border bg-card px-[1.1rem] py-[0.7rem] text-[0.82rem] font-bold text-muted-foreground process-tab max-sm:flex-none dark:border-border/82 dark:bg-card/76"
          >
            {SERVICE_PROCESS_LABELS[service.slug] ?? service.title}
          </button>
        ))}
      </div>
      <ProcessSteps steps={steps} keyPrefix={activeService} live />
    </div>
  );
}
