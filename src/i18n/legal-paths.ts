import type { Locale } from "@/i18n/config";
import type { LegalKey } from "@/content/legal/types";

export type LegalSlug =
  | "aviso-legal"
  | "legal-notice"
  | "privacidad"
  | "privacy"
  | "soporte"
  | "support";

const legalSlugs: Record<Locale, Record<LegalKey, LegalSlug>> = {
  es: {
    legalNotice: "aviso-legal",
    privacy: "privacidad",
    support: "soporte",
  },
  en: {
    legalNotice: "legal-notice",
    privacy: "privacy",
    support: "support",
  },
};

/** Map any known legal slug to the canonical path for a target locale. */
const slugToKey: Record<string, LegalKey> = {
  "aviso-legal": "legalNotice",
  "legal-notice": "legalNotice",
  privacidad: "privacy",
  privacy: "privacy",
  soporte: "support",
  support: "support",
};

export function getLegalPath(locale: Locale, key: LegalKey): string {
  return `/${locale}/${legalSlugs[locale][key]}`;
}

export function getLocalizedLegalPath(
  pathname: string,
  nextLocale: Locale,
): string | null {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length < 2) return null;

  const slug = segments[1];
  const key = slugToKey[slug];
  if (!key) return null;

  return getLegalPath(nextLocale, key);
}

export function isLegalSlug(slug: string): slug is LegalSlug {
  return slug in slugToKey;
}
