import { jsonLdScript } from "@/lib/seo";

/**
 * The structured data (JSON-LD) of a page: one `<script type="application/ld+json">` per block. The text comes from
 * `jsonLdScript` in seo.ts, which escapes "<" so nothing in the data can close the tag early.
 */
export function JsonLd({ data }: { data: readonly object[] }) {
  return (
    <>
      {data.map((block, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(block).children }}
        />
      ))}
    </>
  );
}
