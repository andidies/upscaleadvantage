import type { Locale } from "@/lib/i18n";

/**
 * Privacy policy content.
 *
 * Paste the APPROVED policy text into `sections` for each language and set
 * `approved: true` only after the owner (and, if they choose, their counsel)
 * has approved it. While `approved` is false the Privacy page is labelled as
 * pending and the form does not link to it. See PRIVACY-DATA.md for the data
 * the site's active integrations collect.
 */
export interface PrivacySection {
  heading: string;
  paragraphs: string[];
}

export interface PrivacyPolicy {
  approved: boolean;
  /** Shown as "Last updated" once approved, e.g. "2027-01-15". */
  lastUpdated?: string;
  sections: PrivacySection[];
}

export const privacyPolicies: Record<Locale, PrivacyPolicy> = {
  en: { approved: false, sections: [] },
  fr: { approved: false, sections: [] },
};

export function isPrivacyApproved(locale: Locale): boolean {
  const policy = privacyPolicies[locale];
  return policy.approved && policy.sections.length > 0;
}
