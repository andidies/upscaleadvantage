import Link from "next/link";

/** Closing navy band with a heading, optional text and one primary link. */
export function CtaBand({
  heading,
  body,
  cta,
}: {
  heading: string;
  body?: string;
  cta: { href: string; label: string };
}) {
  return (
    <section className="section section--navy cta-band" aria-labelledby="cta-band-heading">
      <div className="container">
        <h2 id="cta-band-heading">{heading}</h2>
        {body ? <p>{body}</p> : null}
        <div className="btn-row">
          <Link href={cta.href} className="btn btn--on-navy">
            {cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
