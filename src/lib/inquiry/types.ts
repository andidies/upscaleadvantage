import type { ServiceKey } from "@/content/types";
import type { Locale } from "@/lib/i18n";

export const LIMITS = {
  name: 120,
  email: 254,
  goalMin: 20,
  goal: 4000,
  website: 200,
} as const;

/** Minimum time between page load and submission before it looks automated. */
export const MIN_FILL_MS = 3000;

export type InquiryField =
  | "name"
  | "email"
  | "goal"
  | "website"
  | "service"
  | "language";

export type InquiryErrorKey =
  | "nameRequired"
  | "nameTooLong"
  | "emailRequired"
  | "emailInvalid"
  | "emailTooLong"
  | "goalRequired"
  | "goalTooShort"
  | "goalTooLong"
  | "websiteInvalid"
  | "serviceInvalid"
  | "languageInvalid";

export interface InquiryValues {
  name: string;
  email: string;
  goal: string;
  website: string;
  service: string;
  language: string;
}

export interface ValidInquiry {
  name: string;
  email: string;
  goal: string;
  website?: string;
  service?: ServiceKey;
  language?: Locale;
  pageLocale: Locale;
}

export type InquiryState =
  | { status: "idle" }
  | {
      status: "invalid";
      errors: Partial<Record<InquiryField, InquiryErrorKey>>;
      values: InquiryValues;
    }
  | { status: "failed"; values: InquiryValues }
  | { status: "unavailable"; values: InquiryValues }
  | { status: "sent" };
