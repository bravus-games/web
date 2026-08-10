import type { Locale } from "@/i18n/config";
import { legalDocumentsEn } from "./en";
import { legalDocumentsEs } from "./es";
import type { LegalDocument, LegalKey } from "./types";

const byLocale = {
  es: legalDocumentsEs,
  en: legalDocumentsEn,
} as const;

export function getLegalDocument(locale: Locale, key: LegalKey): LegalDocument {
  return byLocale[locale][key];
}

export type { LegalDocument, LegalKey } from "./types";
