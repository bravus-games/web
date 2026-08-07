import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { games } from "@/lib/games";

const siteUrl = "https://bravus.games";

const staticPaths = [
  "",
  "/aviso-legal",
  "/privacidad",
  "/terminos",
  "/cookies",
  "/soporte",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${siteUrl}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.4,
      });
    }

    for (const game of games) {
      entries.push({
        url: `${siteUrl}/${locale}/juegos/${game.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
