import { getDictionary } from "@/content";
import type { ServiceKey } from "@/content/types";
import { href, INQUIRY_ANCHOR, type Locale } from "./i18n";

/**
 * Where a service name links to: the flagship has its own page, the three
 * supporting offers link to their anchor on the Services page.
 */
export function serviceHref(locale: Locale, key: ServiceKey): string {
  if (key === "launch") return href("launch", locale);
  const detail = getDictionary(locale).services.details.find(
    (item) => item.key === key,
  );
  return href("services", locale, detail?.anchor);
}

/** Contact form link with an allowlisted service preselected. */
export function inquiryHref(locale: Locale, key: ServiceKey): string {
  return `${href("contact", locale)}?service=${encodeURIComponent(key)}#${INQUIRY_ANCHOR}`;
}
