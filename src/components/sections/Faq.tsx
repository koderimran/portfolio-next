import { FAQS } from "@/data/shared/faq";
import { Reveal } from "@/components/ui/Reveal";

/** The visible FAQ. Home and About use the shared FAQS; a page with its own questions passes `items`. */
export function Faq({ items = FAQS }: { items?: readonly { q: string; a: string }[] }) {
  return (
    <Reveal className="faq-numbered mt-10">
      {items.map((f, index) => (
        <details key={f.q} className="faq-numbered-item group">
          <summary>
            <span className="faq-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span className="faq-question">{f.q}</span>
            <span className="faq-toggle" aria-hidden="true">+</span>
          </summary>
          <div className="faq-answer"><p>{f.a}</p></div>
        </details>
      ))}
    </Reveal>
  );
}
