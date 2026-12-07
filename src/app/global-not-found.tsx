import type { Metadata } from "next";
import Link from "next/link";
import { RootDocument } from "@/components/RootDocument";
import { SiteShell } from "@/components/SiteShell";
import en from "@/content/en";
import fr from "@/content/fr";

export const metadata: Metadata = {
  title: "Page not found | Upscale Advantage",
  robots: { index: false },
};

/** 404 for unmatched URLs. Bilingual because the language is unknown. */
export default function GlobalNotFound() {
  return (
    <RootDocument locale="en">
      <SiteShell locale="en" page="home">
        <section className="hero" aria-labelledby="page-title">
          <div className="container prose">
            <h1 id="page-title">{en.notFound.h1}</h1>
            <p className="lead">{en.notFound.body}</p>
            <p>
              <Link href="/" className="text-link">
                {en.notFound.home}
              </Link>
            </p>
            <div lang="fr" style={{ marginTop: "3rem" }}>
              <h2>{fr.notFound.h1}</h2>
              <p>{fr.notFound.body}</p>
              <p>
                <Link href="/fr" className="text-link">
                  {fr.notFound.home}
                </Link>
              </p>
            </div>
          </div>
        </section>
      </SiteShell>
    </RootDocument>
  );
}
