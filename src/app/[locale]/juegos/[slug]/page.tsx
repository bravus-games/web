import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { categories, games, getGameBySlug } from "@/lib/games";
import { absoluteUrl } from "@/lib/site";
import { t } from "@/lib/utils";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    games.map((game) => ({ locale, slug: game.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) return {};

  const game = getGameBySlug(slug);
  if (!game) return {};

  const dictionary = await getDictionary(localeParam);
  const name = t(dictionary, game.nameKey);
  const path = `/${localeParam}/juegos/${slug}`;

  return {
    title: name,
    description: `${name} — Bravus Games`,
    alternates: {
      canonical: absoluteUrl(path),
      languages: {
        es: absoluteUrl(`/es/juegos/${slug}`),
        en: absoluteUrl(`/en/juegos/${slug}`),
        "x-default": absoluteUrl(`/es/juegos/${slug}`),
      },
    },
    openGraph: {
      title: name,
      description: `${name} — Bravus Games`,
      url: absoluteUrl(path),
      images: [game.image],
    },
  };
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) notFound();

  const locale = localeParam as Locale;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  const dictionary = await getDictionary(locale);
  const name = t(dictionary, game.nameKey);
  const category = categories.find((item) => item.id === game.category);
  const categoryName = category ? t(dictionary, category.nameKey) : "";
  const statusLabel =
    game.status === "available"
      ? dictionary.games.available
      : dictionary.games.comingSoon;
  const hasGooglePlay = Boolean(game.stores.googlePlay);

  return (
    <main className="bg-surface py-16 sm:py-20">
      <Container className="max-w-4xl">
        <Link
          href={`/${locale}#juegos`}
          className="text-sm font-medium text-subtle transition-colors hover:text-ink"
        >
          ← {dictionary.nav.games}
        </Link>

        <div className="mt-8 grid gap-10 md:grid-cols-[280px_1fr] md:items-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-muted">
            <Image
              src={game.image}
              alt={name}
              fill
              priority
              className="object-cover"
              sizes="280px"
            />
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-subtle">
              {categoryName}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {name}
            </h1>
            <p className="mt-3 inline-flex rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold text-subtle">
              {statusLabel}
            </p>

            <div className="mt-8">
              <Button
                href={game.stores.googlePlay ?? "#"}
                variant="primary"
                target={hasGooglePlay ? "_blank" : undefined}
                rel={hasGooglePlay ? "noopener noreferrer" : undefined}
              >
                {dictionary.games.googlePlay}
                <ExternalLink size={14} aria-hidden />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
