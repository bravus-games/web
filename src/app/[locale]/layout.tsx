import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { DocumentLang } from "@/components/shared/DocumentLang";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) return {};

  const dictionary = await getDictionary(localeParam);

  return {
    title: {
      absolute: dictionary.meta.title,
    },
    description: dictionary.meta.description,
    alternates: {
      canonical: absoluteUrl(`/${localeParam}`),
      languages: {
        es: absoluteUrl("/es"),
        en: absoluteUrl("/en"),
        "x-default": absoluteUrl("/es"),
      },
    },
    openGraph: {
      type: "website",
      locale: localeParam === "es" ? "es_ES" : "en_US",
      url: absoluteUrl(`/${localeParam}`),
      siteName: "Bravus Games",
      title: dictionary.meta.ogTitle,
      description: dictionary.meta.ogDescription,
      images: [
        {
          url: "/logo-icon-blue.png",
          width: 512,
          height: 512,
          alt: "Bravus Games",
        },
      ],
    },
    twitter: {
      card: "summary",
      title: dictionary.meta.ogTitle,
      description: dictionary.meta.ogDescription,
      images: ["/logo-icon-blue.png"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();

  const locale = localeParam as Locale;
  const dictionary = await getDictionary(locale);

  return (
    <div className="min-h-screen">
      <DocumentLang locale={locale} />
      <Header locale={locale} dictionary={dictionary} />
      {children}
      <Footer locale={locale} dictionary={dictionary} />
    </div>
  );
}
