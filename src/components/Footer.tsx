import Link from "next/link";
import { getDictionary } from "@/content";
import { href, otherLocale, routes, type Locale, type PageKey } from "@/lib/i18n";

export function Footer({ locale, page }: { locale: Locale; page: PageKey }) {
  const t = getDictionary(locale);
  const other = otherLocale(locale);
  const links: { page: PageKey; label: string }[] = [
    { page: "home", label: t.common.nav.home },
    { page: "services", label: t.common.nav.services },
    { page: "about", label: t.common.nav.about },
    { page: "contact", label: t.common.nav.contact },
    { page: "privacy", label: t.common.privacy },
  ];

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <p className="site-footer__brand">{t.common.brand}</p>
          <p>{t.common.footerTagline}</p>
          <p>{t.common.footerLocation}</p>
        </div>
        <nav aria-label={t.common.footerNavLabel}>
          <ul>
            {links.map((link) => (
              <li key={link.page}>
                <Link href={href(link.page, locale)}>{link.label}</Link>
              </li>
            ))}
            <li>
              <a
                href={routes[page][other]}
                hrefLang={other}
                lang={other}
              >
                {getDictionary(other).localeName}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
