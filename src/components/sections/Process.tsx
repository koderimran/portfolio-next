"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/site";
import { SERVICE_PROCESSES } from "@/lib/service-content";

const SERVICE_PROCESS_LABELS: Record<string, string> = {
  "web-analytics-tracking": "Analytics & Tracking",
  "ads-management-optimization": "Paid Ads",
  "shopify-design-tracking-ads": "Shopify",
  "wordpress-design-tracking-ads": "WordPress",
};

export function Process() {
  const [activeService, setActiveService] = useState(SERVICES[0].slug);
  const steps = SERVICE_PROCESSES[activeService] ?? SERVICE_PROCESSES["web-analytics-tracking"];

  return (
    <div className="process-showcase mt-10">
      <div className="process-service-tabs" role="group" aria-label="Choose a service to view its process">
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
            <span className="process-journey-phase">PHASE {String(index + 1).padStart(2, "0")}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
