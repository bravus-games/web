import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPageContent } from "@/components/shared/LegalPageContent";
import type { LegalDocument } from "@/content/legal/types";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, type Locale } from "@/i18n/config";

type LegacyLegalKey = "terms" | "cookies";

export function createLegacyLegalPage(legalKey: LegacyLegalKey) {
  async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: localeParam } = await params;
    if (!isLocale(localeParam)) notFound();

    const locale = localeParam as Locale;
    const dictionary = await getDictionary(locale);
    const content = dictionary.legal[legalKey];

    const document: LegalDocument = {
      title: content.title,
      updated: content.updated,
      metaDescription: content.sections[0]?.body.slice(0, 155) ?? content.title,
      sections: content.sections.map((section) => ({
        title: section.title,
        blocks: [{ type: "p", content: [section.body] }],
      })),
    };

    return <LegalPageContent document={document} />;
  }

  async function generateMetadata({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }): Promise<Metadata> {
    const { locale: localeParam } = await params;
    if (!isLocale(localeParam)) return {};

    const dictionary = await getDictionary(localeParam);
    const content = dictionary.legal[legalKey];

    return {
      title: content.title,
      description: content.sections[0]?.body.slice(0, 155),
    };
  }

  return { Page, generateMetadata };
}
