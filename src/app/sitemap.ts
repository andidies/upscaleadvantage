import type { MetadataRoute } from "next";
import { METADATA_BASE } from "@/config/site";
import { pageKeys, routes } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, METADATA_BASE).toString();
  return pageKeys.flatMap((page) =>
    (["en", "fr"] as const).map((locale) => ({
      url: url(routes[page][locale]),
      alternates: {
        languages: {
          en: url(routes[page].en),
          fr: url(routes[page].fr),
          "x-default": url(routes[page].en),
        },
      },
    })),
  );
}
