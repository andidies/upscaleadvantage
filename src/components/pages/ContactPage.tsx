import { BOOKING_URL, INQUIRY_ENABLED, PUBLIC_CONTACT_EMAIL } from "@/config/site";
import { getDictionary } from "@/content";
import { isPrivacyApproved } from "@/content/privacy";
import { BOOKING_ANCHOR, href, INQUIRY_ANCHOR, type Locale } from "@/lib/i18n";
import { ContactForm } from "../ContactForm";
import { SiteShell } from "../SiteShell";

export function ContactPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const c = t.contact;

  return (
    <SiteShell locale={locale} page="contact">
      <section className="hero" aria-labelledby="page-title" style={{ paddingBottom: "2.5rem" }}>
        <div className="container">
          <h1 id="page-title">{c.h1}</h1>
          <p className="lead">{c.intro}</p>
        </div>
      </section>

      <div className="container contact-grid" style={{ paddingBottom: "var(--space-section)" }}>
        <section id={BOOKING_ANCHOR} className="panel panel--navy" aria-labelledby="book-heading">
          <h2 id="book-heading">{c.booking.heading}</h2>
          <p>{c.booking.languages}</p>
          {BOOKING_URL ? (
            <a className="btn btn--on-navy" href={BOOKING_URL}>
              {t.common.bookCall}
            </a>
          ) : PUBLIC_CONTACT_EMAIL ? (
            <p>
              {c.booking.emailFallback}{" "}
              <a href={`mailto:${PUBLIC_CONTACT_EMAIL}`}>{PUBLIC_CONTACT_EMAIL}</a>
            </p>
          ) : INQUIRY_ENABLED ? (
            <p>
              <a href={`#${INQUIRY_ANCHOR}`}>{c.booking.formFallback}</a>
            </p>
          ) : (
            <p>{c.booking.unavailable}</p>
          )}
        </section>

        <section id={INQUIRY_ANCHOR} className="panel" aria-labelledby="message-heading">
          <h2 id="message-heading">{c.form.heading}</h2>
          {INQUIRY_ENABLED ? (
            <ContactForm
              locale={locale}
              copy={c.form}
              services={t.services.details.map(({ key, name }) => ({ key, name }))}
              bookingHref={BOOKING_URL}
              contactEmail={PUBLIC_CONTACT_EMAIL}
              privacyHref={isPrivacyApproved(locale) ? href("privacy", locale) : undefined}
              privacyLabel={t.common.privacy}
            />
          ) : (
            <div className="alert alert--info" role="note">
              <h3>{c.form.unavailable.heading}</h3>
              {PUBLIC_CONTACT_EMAIL ? (
                <p>
                  {c.form.unavailable.email}{" "}
                  <a href={`mailto:${PUBLIC_CONTACT_EMAIL}`}>{PUBLIC_CONTACT_EMAIL}</a>
                </p>
              ) : BOOKING_URL ? (
                <p>
                  <a href={BOOKING_URL}>{c.form.unavailable.booking}</a>
                </p>
              ) : (
                <p>{c.form.unavailable.none}</p>
              )}
            </div>
          )}
        </section>
      </div>
    </SiteShell>
  );
}
