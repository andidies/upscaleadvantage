import { PUBLIC_CONTACT_EMAIL } from "@/config/site";
import { getDictionary } from "@/content";
import { isPrivacyApproved, privacyPolicies } from "@/content/privacy";
import type { Locale } from "@/lib/i18n";
import { SiteShell } from "../SiteShell";

export function PrivacyPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const p = t.privacy;
  const policy = privacyPolicies[locale];
  const approved = isPrivacyApproved(locale);

  return (
    <SiteShell locale={locale} page="privacy">
      <section className="hero" aria-labelledby="page-title">
        <div className="container prose">
          <h1 id="page-title">{p.h1}</h1>
          {approved ? (
            <>
              {policy.lastUpdated ? (
                <p className="muted">
                  <time dateTime={policy.lastUpdated}>{policy.lastUpdated}</time>
                </p>
              ) : null}
              {policy.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
              ))}
            </>
          ) : (
            <div className="alert alert--pending" role="note">
              <h2>{p.pendingLabel}</h2>
              <p>{p.pendingBody}</p>
              {PUBLIC_CONTACT_EMAIL ? (
                <p>
                  {p.pendingContact}{" "}
                  <a href={`mailto:${PUBLIC_CONTACT_EMAIL}`}>{PUBLIC_CONTACT_EMAIL}</a>.
                </p>
              ) : null}
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
