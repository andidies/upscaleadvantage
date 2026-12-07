import { isServiceKey } from "@/content/types";
import { locales, type Locale } from "@/lib/i18n";
import {
  LIMITS,
  type InquiryErrorKey,
  type InquiryField,
  type InquiryValues,
  type ValidInquiry,
} from "./types";

const EMAIL = /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/;
const HOSTNAME = /^([a-z0-9-]+\.)+[a-z]{2,}$/i;

function text(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === "string" ? value : "";
}

/** Collapse whitespace in single-line fields and strip control characters. */
function singleLine(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim();
}

function multiLine(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .replace(/\r\n?/g, "\n")
    .trim();
}

function normaliseWebsite(value: string): string | undefined {
  const candidate = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(candidate);
    if (!["http:", "https:"].includes(url.protocol)) return undefined;
    if (!HOSTNAME.test(url.hostname)) return undefined;
    return url.toString();
  } catch {
    return undefined;
  }
}

export function readValues(form: FormData): InquiryValues {
  return {
    name: singleLine(text(form, "name")).slice(0, LIMITS.name + 50),
    email: singleLine(text(form, "email")).slice(0, LIMITS.email + 50),
    goal: multiLine(text(form, "goal")).slice(0, LIMITS.goal + 500),
    website: singleLine(text(form, "website")).slice(0, LIMITS.website + 50),
    service: singleLine(text(form, "service")),
    language: singleLine(text(form, "language")),
  };
}

function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function validate(
  values: InquiryValues,
  pageLocale: Locale,
):
  | { ok: true; inquiry: ValidInquiry }
  | { ok: false; errors: Partial<Record<InquiryField, InquiryErrorKey>> } {
  const errors: Partial<Record<InquiryField, InquiryErrorKey>> = {};

  if (!values.name) errors.name = "nameRequired";
  else if (values.name.length > LIMITS.name) errors.name = "nameTooLong";

  if (!values.email) errors.email = "emailRequired";
  else if (values.email.length > LIMITS.email) errors.email = "emailTooLong";
  else if (!EMAIL.test(values.email)) errors.email = "emailInvalid";

  if (!values.goal) errors.goal = "goalRequired";
  else if (values.goal.length < LIMITS.goalMin) errors.goal = "goalTooShort";
  else if (values.goal.length > LIMITS.goal) errors.goal = "goalTooLong";

  let website: string | undefined;
  if (values.website) {
    website =
      values.website.length <= LIMITS.website
        ? normaliseWebsite(values.website)
        : undefined;
    if (!website) errors.website = "websiteInvalid";
  }

  if (values.service && !isServiceKey(values.service)) {
    errors.service = "serviceInvalid";
  }

  if (values.language && !isLocale(values.language)) {
    errors.language = "languageInvalid";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    inquiry: {
      name: values.name,
      email: values.email,
      goal: values.goal,
      website,
      service: isServiceKey(values.service) ? values.service : undefined,
      language: isLocale(values.language) ? values.language : undefined,
      pageLocale,
    },
  };
}
