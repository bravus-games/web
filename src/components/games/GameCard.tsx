"use client";

import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/types";
import type { Locale } from "@/i18n/config";
import type { Game } from "@/lib/types";
import { t, cn } from "@/lib/utils";

interface GameCardProps {
  game: Game;
  locale: Locale;
  dictionary: Dictionary;
  featured?: boolean;
  className?: string;
}

const categoryShortKey: Record<string, string> = {
  party: "games.categories.party.short",
  daily: "games.categories.daily.short",
  sports: "games.categories.sports.short",
};

const categoryPill: Record<string, string> = {
  party: "bg-brand text-white",
  daily: "bg-brand-secondary text-ink",
  sports: "bg-ink text-white",
};

export function GameCard({
  game,
  locale,
  dictionary,
  featured = false,
  className,
}: GameCardProps) {
  const name = t(dictionary, game.nameKey);
  const categoryLabel = t(dictionary, categoryShortKey[game.category]);
  const isAvailable = game.status === "available";
  const statusLabel = isAvailable
    ? dictionary.games.googlePlay
    : dictionary.games.comingSoon;
  const googlePlayHref = game.stores.googlePlay ?? "#";
  const hasGooglePlay = Boolean(game.stores.googlePlay);

  return (
    <article className={cn("group flex w-full flex-col", className)}>
      <Link
        href={`/${locale}/juegos/${game.slug}`}
        className={cn(
          "relative block overflow-hidden rounded-[var(--radius-cover)] transition-transform duration-200 ease-out",
          "active:scale-[0.985] md:active:scale-100",
          "md:group-hover:-translate-y-1.5 md:group-hover:scale-[1.015]",
          featured && "shadow-[0_18px_40px_-24px_rgba(11,16,32,0.35)]",
        )}
        aria-label={name}
      >
        <div className="relative aspect-[4/5] w-full">
          <Image
            src={game.image}
            alt={name}
            fill
            loading="lazy"
            className="object-cover"
            sizes="(max-width: 768px) 78vw, 260px"
          />
          <span
            className={cn(
              "absolute left-3 top-3 rounded-[var(--radius-pill)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em]",
              categoryPill[game.category],
            )}
          >
            {categoryLabel}
          </span>
        </div>
      </Link>

      <div className="mt-3 space-y-1 px-0.5">
        <h3 className="font-display text-[16px] font-semibold tracking-[-0.02em] text-ink sm:text-[17px] md:text-[18px]">
          <Link
            href={`/${locale}/juegos/${game.slug}`}
            className="transition-opacity duration-200 hover:opacity-70"
          >
            {name}
          </Link>
        </h3>

        {hasGooglePlay ? (
          <a
            href={googlePlayHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-[13px] font-medium text-subtle transition-colors duration-200 hover:text-ink md:text-[14px]"
          >
            {statusLabel}
          </a>
        ) : (
          <p className="text-[13px] font-medium text-subtle md:text-[14px]">
            {statusLabel}
          </p>
        )}
      </div>
    </article>
  );
}
