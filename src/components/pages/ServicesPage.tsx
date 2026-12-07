import Link from "next/link";
import { getDictionary } from "@/content";
import { inquiryHref } from "@/lib/links";
import { BOOKING_ANCHOR, href, type Locale } from "@/lib/i18n";
import { CtaBand } from "../CtaBand";
import { SiteShell } from "../SiteShell";

export function ServicesPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const s = t.services;

  return (
    <SiteShell locale={locale} page="services">
      <section className="hero" aria-labelledby="page-title">
        <div className="container">
          <h1 id="page-title">{s.h1}</h1>
          <p className="lead">{s.intro}</p>
          <nav className="toc" aria-label={s.onThisPage}>
            <ul>
              {s.details.map((detail) => (
                <li key={detail.key}>
                  <a href={`#${detail.anchor}`}>{detail.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: "var(--space-section)" }}>
        {s.details.map((detail) => {
          const flagship = detail.key === "launch";
          // The flagship CTA leads to its dedicated page; the others open the
          // contact form with the service preselected.
          const ctaHref = flagship ? href("launch", locale) : inquiryHref(locale, detail.key);
          return (
            <section
              key={detail.key}
              id={detail.anchor}
              className={`service-detail${flagship ? " service-detail--flagship" : ""}`}
              aria-labelledby={`${detail.anchor}-heading`}
            >
              <div>
                {flagship ? <span className="eyebrow">{t.launchTeaser.label}</span> : null}
                <h2 id={`${detail.anchor}-heading`}>{detail.name}</h2>
                <p className="service-detail__audience">{detail.audience}</p>
              </div>
              <div>
                <p>{detail.body}</p>
                {detail.extra ? <p>{detail.extra}</p> : null}
                {detail.receive ? (
                  <dl className="receive">
                    <dt>{s.receiveLabel}</dt>
                    <dd>{detail.receive}</dd>
                  </dl>
                ) : null}
                <div className="btn-row">
                  <Link
                    href={ctaHref}
                    className={flagship ? "btn btn--on-navy" : "btn btn--secondary"}
                  >
                    {detail.cta}
                  </Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CtaBand
        heading={s.start.heading}
        body={s.start.body}
        cta={{ href: href("contact", locale, BOOKING_ANCHOR), label: t.common.bookCall }}
      />
    </SiteShell>
  );
}
