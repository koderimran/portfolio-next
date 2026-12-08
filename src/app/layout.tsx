import "./globals.css";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { rootMetadata, siteJsonLd } from "@/lib/seo";

/** Site-wide <title>, description, Open Graph, Twitter card, robots and favicon (every page overrides what it needs). */
export const metadata = rootMetadata();

const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Manrope:wght@400..800&display=swap";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: the inline script below adds the "js" class to <html> before React hydrates,
    // and the theme provider toggles "dark" on it later.
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS_URL} />
        {/* Scroll-reveal content is only hidden when JS runs; without it everything stays visible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Site-wide entities (website, Imran, Koder Imran) for search and answer engines. */}
        <JsonLd data={[siteJsonLd()]} />
      </head>
      <body>
        <ThemeProvider>
          <div className="page-frame">
            <Header />
            <main>{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
