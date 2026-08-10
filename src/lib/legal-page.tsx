import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { LegalPageContent } from "@/components/shared/LegalPageContent";
import { getLegalDocument } from "@/content/legal";
import type { LegalKey } from "@/content/legal/types";
import { isLocale, type Locale } from "@/i18n/config";
import { getLegalPath, type LegalSlug } from "@/i18n/legal-paths";

export function createLegalPage(legalKey: LegalKey, expectedSlug: LegalSlug) {
  async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: localeParam } = await params;
    if (!isLocale(localeParam)) notFound();

    const locale = localeParam as Locale;
    const canonicalSlug = getLegalPath(locale, legalKey).split("/").pop();

    if (canonicalSlug && canonicalSlug !== expectedSlug) {
      redirect(getLegalPath(locale, legalKey));
    }

    const document = getLegalDocument(locale, legalKey);

    return <LegalPageContent document={document} />;
  }

  async function generateMetadata({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }): Promise<Metadata> {
    const { locale: localeParam } = await params;
    if (!isLocale(localeParam)) return {};

    const locale = localeParam as Locale;
    const document = getLegalDocument(locale, legalKey);
    const path = getLegalPath(locale, legalKey);
    const alternateLocale: Locale = locale === "es" ? "en" : "es";

    return {
      title: {
        absolute: `${document.title} | Bravus Games`,
      },
      description: document.metaDescription,
      alternates: {
        canonical: `https://www.bravusgames.com${path}`,
        languages: {
          es: `https://www.bravusgames.com${getLegalPath("es", legalKey)}`,
          en: `https://www.bravusgames.com${getLegalPath("en", legalKey)}`,
          "x-default": `https://www.bravusgames.com${getLegalPath("es", legalKey)}`,
        },
      },
      openGraph: {
        title: `${document.title} | Bravus Games`,
        description: document.metaDescription,
        url: `https://www.bravusgames.com${path}`,
        locale: locale === "es" ? "es_ES" : "en_GB",
        alternateLocale: alternateLocale === "es" ? "es_ES" : "en_GB",
      },
    };
  }

  return { Page, generateMetadata };
}
