import type { Locale } from "@/i18n/config";
import { legalDocumentsEn } from "./en";
import { legalDocumentsEs } from "./es";
import type { LegalContentMap, LegalKey } from "./types";

const byLocale: Record<Locale, LegalContentMap> = {
  es: legalDocumentsEs,
  en: legalDocumentsEn,
} as const;

export function getLegalDocument(locale: Locale, key: LegalKey): LegalContentMap[LegalKey] {
  return byLocale[locale][key];
}

export type { LegalContentMap, LegalDocument, LegalKey, PrivacyDocument, PrivacyGame } from "./types";
