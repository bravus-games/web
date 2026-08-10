import { notFound } from "next/navigation";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { GamesSection } from "@/components/home/Games";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, type Locale } from "@/i18n/config";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();

  const locale = localeParam as Locale;
  const dictionary = await getDictionary(locale);

  return (
    <main>
      <Hero dictionary={dictionary} />
      <GamesSection locale={locale} dictionary={dictionary} />
      <Manifesto dictionary={dictionary} />
      <About dictionary={dictionary} />
      <Contact dictionary={dictionary} />
    </main>
  );
}
