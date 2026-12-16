"use client";

import { useState } from "react";
import { SERVICES } from "@/data/shared/services";
import { SERVICE_PROCESSES, SERVICE_PROCESS_LABELS, PROCESS_COPY } from "@/data/shared/process";
import { ProcessSteps } from "@/components/sections/process/ProcessSteps";

export function Process() {
  const [activeService, setActiveService] = useState(SERVICES[0].slug);
  const steps = SERVICE_PROCESSES[activeService] ?? SERVICE_PROCESSES["web-analytics-tracking"];

  return (
    <div className="process-showcase mt-10">
      <div className="process-service-tabs" role="group" aria-label={PROCESS_COPY.groupLabel}>
        {SERVICES.map((service) => (
          <button
            key={service.slug}
            type="button"
            aria-pressed={activeService === service.slug}
            onClick={() => setActiveService(service.slug)}
            className="process-service-tab"
          >
            {SERVICE_PROCESS_LABELS[service.slug] ?? service.title}
          </button>
        ))}
      </div>
      <ProcessSteps steps={steps} keyPrefix={activeService} live />
    </div>
  );
}
