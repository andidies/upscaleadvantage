import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/content";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-inter",
});

/** Shared <html>/<body> for the English and French root layouts. */
export function RootDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const t = getDictionary(locale);
  return (
    <html lang={locale} className={`${inter.variable} no-js`} suppressHydrationWarning>
      <body>
        <script
          // Lets CSS show the mobile navigation inline when JavaScript is off.
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.remove('no-js')",
          }}
        />
        <a className="skip-link" href="#main">
          {t.common.skipLink}
        </a>
        {children}
      </body>
    </html>
  );
}
