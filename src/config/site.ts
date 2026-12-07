import "server-only";

/**
 * Site configuration layer.
 *
 * Every launch setting is read here and nowhere else. Values come from
 * environment variables (see .env.example and the README). Public values are
 * rendered into static pages at build time, so rebuild after changing them.
 * Provider secrets and the inquiry recipient are only read on the server and
 * are never sent to the browser.
 */

function clean(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function httpsUrl(value: string | undefined): string | undefined {
  const raw = clean(value);
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return undefined;
    return url.toString();
  } catch {
    return undefined;
  }
}

const EMAIL_PATTERN = /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]+$/;

function email(value: string | undefined): string | undefined {
  const raw = clean(value);
  return raw && EMAIL_PATTERN.test(raw) ? raw : undefined;
}

function siteUrl(): URL | undefined {
  const raw = clean(process.env.SITE_URL);
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.hostname === "localhost"
      ? url
      : undefined;
  } catch {
    return undefined;
  }
}

/** Production origin, e.g. https://www.example.com. Undefined in preview. */
export const SITE_URL = siteUrl();

/** Origin used for absolute metadata URLs. Falls back to localhost, never to a guessed domain. */
export const METADATA_BASE = SITE_URL ?? new URL("http://localhost:3000");

/**
 * Search engines may index the site only when a real production URL is set
 * AND indexing is explicitly switched on.
 */
export const ALLOW_INDEXING =
  Boolean(SITE_URL) && clean(process.env.ALLOW_INDEXING) === "true";

/** External scheduler (Calendly, Cal.com, HubSpot Meetings, ...). HTTPS only. */
export const BOOKING_URL = httpsUrl(process.env.BOOKING_URL);

/** Verified public business email shown to visitors. */
export const PUBLIC_CONTACT_EMAIL = email(process.env.PUBLIC_CONTACT_EMAIL);

export type InquiryProvider = "resend" | "test";

interface ResendSettings {
  provider: "resend";
  apiKey: string;
  to: string;
  from: string;
}

interface TestSettings {
  provider: "test";
  outcome: "success" | "failure";
}

export type InquirySettings = ResendSettings | TestSettings;

/**
 * Server-only inquiry delivery settings. Returns undefined when delivery is
 * not fully configured, in which case the form is not offered to visitors.
 */
export function getInquirySettings(): InquirySettings | undefined {
  const provider = clean(process.env.INQUIRY_PROVIDER);

  if (provider === "resend") {
    const apiKey = clean(process.env.RESEND_API_KEY);
    const to = email(process.env.INQUIRY_TO_EMAIL);
    const from = clean(process.env.INQUIRY_FROM_EMAIL);
    if (!apiKey || !to || !from) return undefined;
    return { provider, apiKey, to, from };
  }

  // The test provider never sends anything. It exists to verify the form's
  // success and failure states locally, and refuses to run in production
  // unless explicitly allowed for a local production-build check.
  if (provider === "test") {
    const allowed =
      process.env.NODE_ENV !== "production" ||
      clean(process.env.ALLOW_TEST_INQUIRY_PROVIDER) === "true";
    if (!allowed) return undefined;
    const outcome =
      clean(process.env.INQUIRY_TEST_OUTCOME) === "failure"
        ? "failure"
        : "success";
    return { provider, outcome };
  }

  return undefined;
}

export const INQUIRY_ENABLED = Boolean(getInquirySettings());
