import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * The owner photo: one transparent cut-out, the same in every theme (the hero blends it per theme in CSS).
 * width/height are the file's real size (500x500): they only give the box its shape before the file has
 * loaded, so it sits in its final place from the first frame instead of jumping in when the file arrives.
 * It is at the top of the home page and the About page, so by default it loads with high priority. A page
 * that shows it further down passes `priority={false}`, so it loads lazily and does not compete with the
 * content at the top.
 */
export function Portrait({ alt, className, priority = true }: { alt: string; className: string; priority?: boolean }) {
  return (
    <img
      src={SITE.portrait}
      alt={alt}
      width={500}
      height={500}
      {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const, decoding: "async" as const })}
      className={cn(className, "object-cover")}
    />
  );
}
