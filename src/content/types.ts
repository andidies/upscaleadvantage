import type { PageKey } from "@/lib/i18n";

/** Allowlisted service keys used by the inquiry form and ?service= links. */
export const serviceKeys = [
  "assessment",
  "launch",
  "fractional-cro",
  "sales-operations",
] as const;
export type ServiceKey = (typeof serviceKeys)[number];

export function isServiceKey(value: unknown): value is ServiceKey {
  return (
    typeof value === "string" &&
    (serviceKeys as readonly string[]).includes(value)
  );
}

export interface PageMeta {
  title: string;
  description: string;
}

export interface ServiceSummary {
  key: ServiceKey;
  name: string;
  summary: string;
}

export interface ServiceDetail {
  key: ServiceKey;
  /** Anchor id on the Services page. */
  anchor: string;
  name: string;
  audience: string;
  body: string;
  receive?: string;
  extra?: string;
  cta: string;
}

export interface Phase {
  days: string;
  title: string;
  work: string;
  deliverable: string;
}

export interface Founder {
  name: string;
  role: string;
  bio: string[];
}

export interface Dictionary {
  localeName: string;
  /** Label of the link that switches to this dictionary's language. */
  switchToLabel: string;
  switchToShort: string;
  meta: Record<PageKey, PageMeta>;
  common: {
    brand: string;
    skipLink: string;
    nav: Record<"home" | "services" | "about" | "contact", string>;
    navLabel: string;
    menuOpen: string;
    menuClose: string;
    bookCall: string;
    bookCallShort: string;
    languageLabel: string;
    footerTagline: string;
    footerLocation: string;
    footerNavLabel: string;
    privacy: string;
    opensInNewTab: string;
  };
  home: {
    h1: string;
    intro: string;
    languages: string;
    secondaryCta: string;
    problem: { heading: string; body: string[] };
    first90: {
      heading: string;
      steps: { title: string; body: string }[];
      link: string;
    };
    stages: { heading: string; services: ServiceSummary[] };
    founders: { heading: string; body: string[]; link: string };
    closing: { heading: string; body: string };
  };
  services: {
    h1: string;
    intro: string;
    onThisPage: string;
    receiveLabel: string;
    details: ServiceDetail[];
    start: { heading: string; body: string };
  };
  launch: {
    h1: string;
    intro: string;
    phasesHeading: string;
    workLabel: string;
    deliverableLabel: string;
    phases: Phase[];
    team: { heading: string; body: string };
    cta: string;
  };
  about: {
    h1: string;
    intro: string;
    founders: Founder[];
    working: { heading: string; body: string };
  };
  contact: {
    h1: string;
    intro: string;
    booking: {
      heading: string;
      languages: string;
      emailFallback: string;
      formFallback: string;
      unavailable: string;
    };
    form: {
      heading: string;
      intro: string;
      fields: {
        name: string;
        email: string;
        goal: string;
        goalHint: string;
        website: string;
        websiteHint: string;
        service: string;
        serviceNone: string;
        language: string;
        languageNone: string;
        languageEn: string;
        languageFr: string;
      };
      required: string;
      optional: string;
      submit: string;
      submitting: string;
      privacyNote: string;
      errors: {
        summary: string;
        nameRequired: string;
        nameTooLong: string;
        emailRequired: string;
        emailInvalid: string;
        emailTooLong: string;
        goalRequired: string;
        goalTooShort: string;
        goalTooLong: string;
        websiteInvalid: string;
        serviceInvalid: string;
        languageInvalid: string;
      };
      success: { heading: string; body: string; bookLink: string };
      failure: {
        heading: string;
        body: string;
        bookingAlternative: string;
        emailAlternative: string;
      };
      unavailable: {
        heading: string;
        email: string;
        booking: string;
        none: string;
      };
    };
  };
  privacy: {
    h1: string;
    pendingLabel: string;
    pendingBody: string;
    pendingContact: string;
  };
  notFound: { h1: string; body: string; home: string };
  launchTeaser: { label: string };
}
