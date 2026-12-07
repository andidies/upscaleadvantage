export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export type PageKey =
  | "home"
  | "services"
  | "launch"
  | "about"
  | "contact"
  | "privacy";

/**
 * Every public route, in both languages. The language switch, canonical URLs,
 * hreflang alternates and the sitemap are all generated from this table.
 */
export const routes: Record<PageKey, Record<Locale, string>> = {
  home: { en: "/", fr: "/fr" },
  services: { en: "/services", fr: "/fr/services" },
  launch: {
    en: "/services/90-day-us-launch",
    fr: "/fr/services/lancement-etats-unis-90-jours",
  },
  about: { en: "/about", fr: "/fr/a-propos" },
  contact: { en: "/contact", fr: "/fr/contact" },
  privacy: { en: "/privacy", fr: "/fr/confidentialite" },
};

export const pageKeys = Object.keys(routes) as PageKey[];

export function href(page: PageKey, locale: Locale, hash?: string): string {
  const path = routes[page][locale];
  return hash ? `${path}#${hash}` : path;
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "fr" : "en";
}

/** Booking section anchor on the Contact page (same id in both languages). */
export const BOOKING_ANCHOR = "book";
export const INQUIRY_ANCHOR = "message";
