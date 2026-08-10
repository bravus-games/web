import type { MetadataRoute } from "next";
import { locales, type Locale } from "@/i18n/config";
import { getLegalPath } from "@/i18n/legal-paths";
import { games } from "@/lib/games";
import { SITE_URL } from "@/lib/site";

const legalKeys = ["legalNotice", "privacy", "support"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    entries.push({
      url: `${SITE_URL}/${locale}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    });

    for (const key of legalKeys) {
      entries.push({
        url: `${SITE_URL}${getLegalPath(locale as Locale, key)}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.4,
      });
    }

    for (const game of games) {
      entries.push({
        url: `${SITE_URL}/${locale}/juegos/${game.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
