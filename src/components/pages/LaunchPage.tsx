import Link from "next/link";
import { getDictionary } from "@/content";
import { inquiryHref } from "@/lib/links";
import { BOOKING_ANCHOR, href, type Locale } from "@/lib/i18n";
import { SiteShell } from "../SiteShell";

export function LaunchPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const l = t.launch;

  return (
    <SiteShell locale={locale} page="launch">
      <section className="hero" aria-labelledby="page-title">
        <div className="container">
          <span className="eyebrow">{t.launchTeaser.label}</span>
          <h1 id="page-title">{l.h1}</h1>
          <p className="lead">{l.intro}</p>
          <div className="btn-row">
            <Link href={href("contact", locale, BOOKING_ANCHOR)} className="btn btn--primary">
              {t.common.bookCall}
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="phases-heading">
        <div className="container">
          <h2 id="phases-heading">{l.phasesHeading}</h2>
          <ol className="phases">
            {l.phases.map((phase, index) => (
              <li className="phase" key={phase.days}>
                <span className="phase__days">{phase.days}</span>
                <h3 id={`phase-${index + 1}`}>{phase.title}</h3>
                <dl>
                  <div>
                    <dt>{l.workLabel}</dt>
                    <dd>{phase.work}</dd>
                  </div>
                  <div className="phase__deliverable">
                    <dt>{l.deliverableLabel}</dt>
                    <dd>{phase.deliverable}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--navy" aria-labelledby="team-heading">
        <div className="container split">
          <h2 id="team-heading">{l.team.heading}</h2>
          <div>
            <p>{l.team.body}</p>
            <div className="btn-row">
              <Link href={inquiryHref(locale, "launch")} className="btn btn--on-navy">
                {l.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
