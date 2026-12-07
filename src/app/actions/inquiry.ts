"use server";

import { deliverInquiry } from "@/lib/inquiry/deliver";
import { MIN_FILL_MS, type InquiryState } from "@/lib/inquiry/types";
import { readValues, validate } from "@/lib/inquiry/validate";
import type { Locale } from "@/lib/i18n";

export async function submitInquiry(
  _previous: InquiryState,
  form: FormData,
): Promise<InquiryState> {
  const pageLocale: Locale = form.get("pageLocale") === "fr" ? "fr" : "en";
  const values = readValues(form);

  // Basic spam protection: a hidden honeypot field humans never fill, and a
  // minimum fill time measured from when the form became interactive.
  const honeypot = form.get("fax");
  const startedAt = Number(form.get("startedAt"));
  const tooFast =
    Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS;
  if ((typeof honeypot === "string" && honeypot.length > 0) || tooFast) {
    return { status: "failed", values };
  }

  const result = validate(values, pageLocale);
  if (!result.ok) {
    return { status: "invalid", errors: result.errors, values };
  }

  const delivery = await deliverInquiry(result.inquiry);
  if (delivery === "accepted") return { status: "sent" };
  if (delivery === "unconfigured") return { status: "unavailable", values };
  return { status: "failed", values };
}
