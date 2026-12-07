import { getDictionary } from "@/content";
import { BOOKING_ANCHOR, href, type Locale } from "@/lib/i18n";
import { CtaBand } from "../CtaBand";
import { SiteShell } from "../SiteShell";

export function AboutPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const a = t.about;

  return (
    <SiteShell locale={locale} page="about">
      <section className="hero" aria-labelledby="page-title">
        <div className="container">
          <h1 id="page-title">{a.h1}</h1>
          <p className="lead">{a.intro}</p>
        </div>
      </section>

      <section className="section section--surface" aria-label={a.founders.map((f) => f.name).join(", ")}>
        <div className="container founders">
          {a.founders.map((founder) => (
            <article className="founder" key={founder.name}>
              <h2>{founder.name}</h2>
              <p className="founder__role">{founder.role}</p>
              {founder.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        heading={a.working.heading}
        body={a.working.body}
        cta={{ href: href("contact", locale, BOOKING_ANCHOR), label: t.common.bookCall }}
      />
    </SiteShell>
  );
}
