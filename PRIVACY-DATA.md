# Visitor data collected by this site

For the owner's review before approving the privacy policy. This is a factual
inventory of the current build, not a policy and not legal advice.

| Integration | Active when | What it collects | Where it goes |
|---|---|---|---|
| Inquiry form (Resend) | `INQUIRY_PROVIDER=resend` and keys set | Full name, work email, U.S. goals message; optional company website, service of interest, preferred language | Sent by email through Resend (US-based email API) to `INQUIRY_TO_EMAIL`. Not stored in a database by this site. Resend keeps delivery logs per its own policy. |
| Booking link | `BOOKING_URL` set | Nothing on this site. Visitors who click leave for the scheduler, which collects whatever its booking form asks. | The scheduler provider you choose (e.g. Calendly, Cal.com). |
| Email link | `PUBLIC_CONTACT_EMAIL` set | Nothing on this site; opens the visitor's mail app. | Your mailbox. |
| Hosting | Always | Standard server/request logs (IP address, user agent, URL, time) | Your hosting provider (e.g. Vercel). |
| Fonts | Always | None. Inter is self-hosted at build time; no request to Google from visitors. | — |

Not present: analytics, advertising pixels, cookies set by this site, CMS,
accounts, or payment flows. The form does not log message contents; on
delivery errors only the provider's HTTP status is logged.

Policy points the owner should decide: data controller name and address,
retention period for inquiry emails, legal bases (Québec Law 25, PIPEDA,
GDPR for European visitors, applicable U.S. state laws), contact for privacy
requests, and the providers listed above.

To publish: put the approved text in `src/content/privacy.ts` for both
languages and set `approved: true`. The pending notice then disappears and the
contact form shows a privacy link next to the submit button.
