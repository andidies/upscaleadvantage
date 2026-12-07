import type { Metadata } from "next";
import { ALLOW_INDEXING, METADATA_BASE } from "@/config/site";
import { getDictionary } from "@/content";
import { routes, type Locale, type PageKey } from "./i18n";

const ogLocale: Record<Locale, string> = { en: "en_US", fr: "fr_CA" };

/** Unique localized title/description, canonical URL and hreflang alternates. */
export function pageMetadata(locale: Locale, page: PageKey): Metadata {
  const t = getDictionary(locale);
  const { title, description } = t.meta[page];
  const path = routes[page][locale];

  return {
    metadataBase: METADATA_BASE,
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages: {
        en: routes[page].en,
        fr: routes[page].fr,
        "x-default": routes[page].en,
      },
    },
    openGraph: {
      type: "website",
      siteName: t.common.brand,
      title,
      description,
      url: path,
      locale: ogLocale[locale],
      alternateLocale: ogLocale[locale === "en" ? "fr" : "en"],
      images: [
        {
          url: `/og/${locale}`,
          width: 1200,
          height: 630,
          alt: `${t.common.brand}. ${t.common.footerTagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/og/${locale}`],
    },
    robots: ALLOW_INDEXING
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}
