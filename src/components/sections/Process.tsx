"use client";

import { useState } from "react";
import { SERVICES, SERVICE_PROCESSES, SERVICE_PROCESS_LABELS, PROCESS_COPY } from "@/data/services";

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
      <ol className="process-journey" aria-live="polite">
        {steps.map((step, index) => (
          <li key={`${activeService}-${step.title}`} className="process-journey-step">
            <span className="process-journey-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <div className="process-journey-copy">
              <h3 className="process-step-title">{step.title}</h3>
              <p>{step.text}</p>
            </div>
            <span className="process-journey-phase">{PROCESS_COPY.phase} {String(index + 1).padStart(2, "0")}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
