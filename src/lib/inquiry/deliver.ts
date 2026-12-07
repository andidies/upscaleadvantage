import "server-only";
import { getInquirySettings, type InquirySettings } from "@/config/site";
import { getDictionary } from "@/content";
import type { ValidInquiry } from "./types";

export type DeliveryResult = "accepted" | "rejected" | "unconfigured";

const TIMEOUT_MS = 10_000;

function serviceName(inquiry: ValidInquiry): string {
  if (!inquiry.service) return "Not specified";
  const detail = getDictionary("en").services.details.find(
    (item) => item.key === inquiry.service,
  );
  return detail?.name ?? inquiry.service;
}

function languageName(inquiry: ValidInquiry): string {
  if (!inquiry.language) return "No preference";
  return inquiry.language === "fr" ? "French" : "English";
}

/** Plain-text email body for the team. Always in English for one inbox format. */
export function formatInquiry(inquiry: ValidInquiry): { subject: string; text: string } {
  const subject = `Website inquiry: ${inquiry.name}${
    inquiry.service ? ` (${serviceName(inquiry)})` : ""
  }`;
  const text = [
    `Name: ${inquiry.name}`,
    `Work email: ${inquiry.email}`,
    `Company website: ${inquiry.website ?? "Not provided"}`,
    `Service of interest: ${serviceName(inquiry)}`,
    `Preferred language: ${languageName(inquiry)}`,
    `Submitted from: ${inquiry.pageLocale === "fr" ? "French" : "English"} contact page`,
    "",
    "What they would like to accomplish in the U.S.:",
    inquiry.goal,
  ].join("\n");
  return { subject, text };
}

async function sendWithResend(
  settings: Extract<InquirySettings, { provider: "resend" }>,
  inquiry: ValidInquiry,
): Promise<DeliveryResult> {
  const { subject, text } = formatInquiry(inquiry);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${settings.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: settings.from,
        to: [settings.to],
        reply_to: inquiry.email,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });

    if (!response.ok) {
      // Log only the status: never the visitor's details or message.
      console.error(`[inquiry] Resend rejected the inquiry (HTTP ${response.status}).`);
      return "rejected";
    }
    const body = (await response.json().catch(() => null)) as { id?: unknown } | null;
    if (!body || typeof body.id !== "string") {
      console.error("[inquiry] Resend response did not include a message id.");
      return "rejected";
    }
    return "accepted";
  } catch (error) {
    const reason = error instanceof Error ? error.name : "UnknownError";
    console.error(`[inquiry] Could not reach Resend (${reason}).`);
    return "rejected";
  }
}

/**
 * Hand the inquiry to the configured provider. Returns "accepted" only when
 * the provider confirmed it accepted the message.
 */
export async function deliverInquiry(inquiry: ValidInquiry): Promise<DeliveryResult> {
  const settings = getInquirySettings();
  if (!settings) return "unconfigured";

  if (settings.provider === "test") {
    // Test provider: sends nothing. Used only to verify form states.
    return settings.outcome === "success" ? "accepted" : "rejected";
  }

  return sendWithResend(settings, inquiry);
}
