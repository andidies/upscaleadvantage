# Upscale Advantage website

Bilingual (English/French) marketing site for Upscale Advantage, built with
Next.js 16 (App Router), TypeScript and plain CSS. No CMS, analytics,
accounts or payments. Every page is prerendered as static HTML; the only
server code is the inquiry form action and the social image routes.

## Run it

Requires Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local   # then fill in what you have
npm run dev                  # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | Generates route types, then `tsc --noEmit` |
| `npm run build` | Production build |
| `npm start` | Serves the production build |

## Page map

| Page | English | French | Component |
|---|---|---|---|
| Home | `/` | `/fr` | `src/components/pages/HomePage.tsx` |
| Services | `/services` | `/fr/services` | `ServicesPage.tsx` |
| 90-Day U.S. Launch | `/services/90-day-us-launch` | `/fr/services/lancement-etats-unis-90-jours` | `LaunchPage.tsx` |
| About | `/about` | `/fr/a-propos` | `AboutPage.tsx` |
| Contact | `/contact` | `/fr/contact` | `ContactPage.tsx` |
| Privacy | `/privacy` | `/fr/confidentialite` | `PrivacyPage.tsx` |

Also generated: `/sitemap.xml`, `/robots.txt`, `/og/en` and `/og/fr`
(text-based social images), `/icon.svg`, and a bilingual 404.

Services anchors (EN / FR): `#market-entry-assessment` / `#evaluation-entree-marche`,
`#90-day-us-launch` / `#lancement-90-jours`, `#fractional-cro` / `#cro-temps-partage`,
`#managed-sales-operations` / `#operations-vente-deleguees`.
Booking CTAs go to `/contact#book` (or `/fr/contact#book`). Service CTAs go to
`/contact?service=<key>#message`, where `<key>` is one of `assessment`,
`launch`, `fractional-cro`, `sales-operations` (anything else is ignored).

## Where to edit

- **Copy:** `src/content/en.ts` and `src/content/fr.ts` (same shape, typed by
  `src/content/types.ts`). Titles, descriptions, labels, form errors and
  confirmations all live there.
- **Privacy policy:** `src/content/privacy.ts`. See `PRIVACY-DATA.md`.
- **Routes / slugs:** `src/lib/i18n.ts`. The language switch, canonical URLs,
  hreflang alternates and sitemap all come from this one table.
- **Design tokens and layout:** `src/app/globals.css`.
- **Images:** there are none yet. Put approved photos in `public/images/` and
  render them with `next/image`. Founder photos would go in `AboutPage.tsx`
  inside each `.founder` article. Do not use stock or generated people.
- **Logo:** the header uses a text wordmark (`Header.tsx`). Replace it with an
  approved logo file when available, and update `src/app/icon.svg` and
  `src/app/og/image.tsx`.

## Configuration

All settings are read in one place: `src/config/site.ts`. See `.env.example`.

| Variable | Scope | Purpose |
|---|---|---|
| `SITE_URL` | public | Production origin for canonical URLs, sitemap and social metadata. Unset in previews (falls back to localhost, never a guessed domain). |
| `ALLOW_INDEXING` | public | `true` lets search engines index. Only takes effect when `SITE_URL` is set. Otherwise every page is `noindex` and `robots.txt` disallows all. |
| `BOOKING_URL` | public | HTTPS scheduler link used by the booking section. |
| `PUBLIC_CONTACT_EMAIL` | public | Verified business email shown as a fallback. |
| `INQUIRY_PROVIDER` | server | `resend` in production. Empty hides the form. |
| `RESEND_API_KEY` | server secret | Resend API key. |
| `INQUIRY_TO_EMAIL` | server secret | Inbox that receives inquiries. Never shown to visitors. |
| `INQUIRY_FROM_EMAIL` | server | Sender on a domain verified in Resend. |
| `INQUIRY_TEST_OUTCOME`, `ALLOW_TEST_INQUIRY_PROVIDER` | local only | For `INQUIRY_PROVIDER=test` (sends nothing). |

Public values are baked into the static pages, so **rebuild/redeploy after
changing them**.

### How the contact page behaves

- **Booking section:** scheduler button if `BOOKING_URL` is set; otherwise
  "online booking isn't available yet" plus the email if set, or a pointer to
  the form if the form is on.
- **Message section:** the form if a provider is configured; otherwise a
  notice offering the email or booking link, or "opening soon". No form is
  shown and no submission is simulated.

The form validates on the server (required fields, email format, length
limits, allowlisted service and language), has a honeypot field and a minimum
fill time, keeps the visitor's input on error, and shows the confirmation only
after the provider returns a message id. Message content is never logged.

## Deploy (Vercel recommended)

1. Push this folder to a GitHub repository.
2. Import it in Vercel (framework preset: Next.js; no build settings needed).
3. Add the environment variables above under Project Settings, Environment
   Variables. Set `SITE_URL` and `ALLOW_INDEXING=true` for **Production only**
   so preview deployments stay `noindex`.
4. In Resend, verify the sending domain (DNS records) and create an API key.
5. Add the custom domain in Vercel and update DNS at your registrar.
6. Redeploy after any change to public variables.

Any Node.js host that runs `npm run build && npm start` also works.

## Launch checklist (inputs still needed)

- [ ] Booking URL (scheduler event link)
- [ ] Public business email address
- [ ] Inquiry recipient inbox, Resend account, verified sending domain, API key
- [ ] Approved English and French privacy policy (`src/content/privacy.ts`)
- [ ] Production domain (`SITE_URL`) and `ALLOW_INDEXING=true` on production
- [ ] Optional: approved logo, founder photos, client proof (only approved material)
- [ ] Native French review of `src/content/fr.ts`

## Verification done in this build

Run: lint, type-check, production build; all 12 pages in both languages at
390, 768 and 1440 px (one H1, html `lang`, unique titles, canonical and
hreflang, language switch target, every internal link and anchor, no
horizontal overflow, no console errors); skip link; mobile menu by keyboard
(open, Tab into links, Escape closes and refocuses the button); reduced
motion; 404; unconfigured contact states; form validation, `?service=`
preselect and rejection of unknown keys, success and failure using the `test`
provider, input kept after failure.

Not run: real delivery through Resend (needs credentials), a real scheduler
link, screen-reader testing on a device.

## Accessibility and design notes

Semantic landmarks, one H1 per page, skip link, visible focus ring, labelled
form controls with linked error messages, keyboard-operable mobile menu,
reduced-motion support, and inline links when JavaScript is off.

Contrast (WCAG 2.1): navy on off-white 14.5:1, muted text 7.0:1, white on
teal button 7.1:1, teal links 6.5:1, light text on navy 10.3:1 or more, error
text 6.4:1, focus ring 4.5:1 (light) / 8.5:1 (navy), input borders 3.7:1.

On phones under 1024px wide (1280px in French) the header button reads "Book
a call" / "Planifier un appel" because the full label doesn't fit; under
352px it moves into the menu. The full label is used in the hero, closing
sections and the contact page.
