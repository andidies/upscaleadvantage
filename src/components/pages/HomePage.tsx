import Link from "next/link";
import { getDictionary } from "@/content";
import { serviceHref } from "@/lib/links";
import { BOOKING_ANCHOR, href, type Locale } from "@/lib/i18n";
import { CtaBand } from "../CtaBand";
import { SiteShell } from "../SiteShell";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const h = t.home;
  const bookHref = href("contact", locale, BOOKING_ANCHOR);
  const launchHref = href("launch", locale);

  return (
    <SiteShell locale={locale} page="home">
      <section className="hero" aria-labelledby="page-title">
        <div className="container">
          <h1 id="page-title">{h.h1}</h1>
          <p className="lead">{h.intro}</p>
          <p className="hero__langs">{h.languages}</p>
          <div className="btn-row">
            <Link href={bookHref} className="btn btn--primary">
              {t.common.bookCall}
            </Link>
            <Link href={launchHref} className="btn btn--secondary">
              {h.secondaryCta}
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="problem-heading">
        <div className="container split">
          <h2 id="problem-heading">{h.problem.heading}</h2>
          <div>
            {h.problem.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy" aria-labelledby="first90-heading">
        <div className="container">
          <h2 id="first90-heading">{h.first90.heading}</h2>
          <ol className="steps">
            {h.first90.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <p style={{ marginTop: "2.5rem" }}>
            <Link href={launchHref} className="text-link">
              {h.first90.link}
            </Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="stages-heading">
        <div className="container">
          <h2 id="stages-heading">{h.stages.heading}</h2>
          <ul className="service-list">
            {h.stages.services.map((service) => {
              const flagship = service.key === "launch";
              return (
                <li key={service.key}>
                  <article
                    className={`service-card${flagship ? " service-card--flagship" : ""}`}
                  >
                    {flagship ? (
                      <span className="eyebrow">{t.launchTeaser.label}</span>
                    ) : null}
                    <h3>
                      <Link href={serviceHref(locale, service.key)}>
                        {service.name}
                      </Link>
                    </h3>
                    <p>{service.summary}</p>
                    <span className="service-card__arrow" aria-hidden="true">
                      →
                    </span>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="founders-heading">
        <div className="container split">
          <h2 id="founders-heading">{h.founders.heading}</h2>
          <div>
            {h.founders.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              <Link href={href("about", locale)} className="text-link">
                {h.founders.link}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        heading={h.closing.heading}
        body={h.closing.body}
        cta={{ href: bookHref, label: t.common.bookCall }}
      />
    </SiteShell>
  );
}
