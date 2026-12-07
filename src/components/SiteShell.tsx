import type { ReactNode } from "react";
import { getDictionary } from "@/content";
import {
  BOOKING_ANCHOR,
  href,
  otherLocale,
  routes,
  type Locale,
  type PageKey,
} from "@/lib/i18n";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** Header, <main> landmark and footer shared by every page. */
export function SiteShell({
  locale,
  page,
  children,
}: {
  locale: Locale;
  page: PageKey;
  children: ReactNode;
}) {
  const t = getDictionary(locale);
  const other = otherLocale(locale);
  const navPages = ["home", "services", "about", "contact"] as const;
  // The flagship page lives under Services, so Services stays current there.
  const currentNav = page === "launch" ? "services" : page;

  return (
    <>
      <Header
        brand={t.common.brand}
        homeHref={href("home", locale)}
        navLabel={t.common.navLabel}
        items={navPages.map((key) => ({
          href: href(key, locale),
          label: t.common.nav[key],
          current: key === currentNav,
        }))}
        language={{
          href: routes[page][other],
          label: getDictionary(other).localeName,
          lang: other,
        }}
        cta={{
          href: href("contact", locale, BOOKING_ANCHOR),
          full: t.common.bookCall,
          short: t.common.bookCallShort,
        }}
        menuOpenLabel={t.common.menuOpen}
        menuCloseLabel={t.common.menuClose}
      />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer locale={locale} page={page} />
    </>
  );
}
