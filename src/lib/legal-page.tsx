import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { LegalPageContent } from "@/components/shared/LegalPageContent";
import { getLegalDocument } from "@/content/legal";
import type { LegalKey } from "@/content/legal/types";
import { isLocale, type Locale } from "@/i18n/config";
import { getLegalPath, type LegalSlug } from "@/i18n/legal-paths";
import { absoluteUrl } from "@/lib/site";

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
        canonical: absoluteUrl(path),
        languages: {
          es: absoluteUrl(getLegalPath("es", legalKey)),
          en: absoluteUrl(getLegalPath("en", legalKey)),
          "x-default": absoluteUrl(getLegalPath("es", legalKey)),
        },
      },
      openGraph: {
        title: `${document.title} | Bravus Games`,
        description: document.metaDescription,
        url: absoluteUrl(path),
        locale: locale === "es" ? "es_ES" : "en_GB",
        alternateLocale: alternateLocale === "es" ? "es_ES" : "en_GB",
      },
    };
  }

  return { Page, generateMetadata };
}
