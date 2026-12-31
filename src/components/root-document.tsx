import { Plus_Jakarta_Sans } from "next/font/google";

import { JsonLd } from "@/components/json-ld";
import { getDictionary, htmlLang, type Locale } from "@/i18n";
import { businessJsonLd } from "@/lib/seo";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

/**
 * Temporary "coming soon" shell: the full site (header, footer, WhatsApp button,
 * scroll reveals) is switched off until the revamp. Restore it from git history.
 */
export function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const dict = getDictionary(locale);

  return (
    <html lang={htmlLang[locale]} className={jakarta.variable}>
      <body className="min-h-svh font-sans">
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-white px-4 py-2 text-navy-900 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {dict.common.skipToContent}
        </a>
        {children}
        <JsonLd data={businessJsonLd(locale)} />
      </body>
    </html>
  );
}
