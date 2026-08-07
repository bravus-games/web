"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import type { EmblaCarouselType } from "embla-carousel";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { GameCard } from "@/components/games/GameCard";
import { Container } from "@/components/ui/Container";
import type { Dictionary } from "@/i18n/dictionaries/types";
import type { Locale } from "@/i18n/config";
import { games } from "@/lib/games";
import { cn } from "@/lib/utils";

interface GamesSectionProps {
  locale: Locale;
  dictionary: Dictionary;
}

const TWEEN_FACTOR_BASE = 0.52;

function numberWithinRange(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max);
}

export function GamesSection({ locale, dictionary }: GamesSectionProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      skipSnaps: false,
      containScroll: false,
    },
    [WheelGesturesPlugin({ forceWheelAxis: "x" })],
  );

  const tweenFactor = useRef(0);
  const [selected, setSelected] = useState(0);
  const [dragging, setDragging] = useState(false);

  const setTweenFactor = useCallback((api: EmblaCarouselType) => {
    tweenFactor.current = TWEEN_FACTOR_BASE * api.scrollSnapList().length;
  }, []);

  const tweenSlides = useCallback((api: EmblaCarouselType) => {
    const engine = api.internalEngine();
    const scrollProgress = api.scrollProgress();
    const slidesInView = api.slidesInView();

    api.scrollSnapList().forEach((scrollSnap, snapIndex) => {
      let diffToTarget = scrollSnap - scrollProgress;
      const slidesInSnap = engine.slideRegistry[snapIndex];

      slidesInSnap.forEach((slideIndex) => {
        if (slidesInView.includes(slideIndex)) {
          if (engine.options.loop) {
            engine.slideLooper.loopPoints.forEach((loopItem) => {
              const target = loopItem.target();
              if (slideIndex === loopItem.index && target !== 0) {
                const sign = Math.sign(target);
                if (sign === -1) {
                  diffToTarget = scrollSnap - (1 + scrollProgress);
                }
                if (sign === 1) {
                  diffToTarget = scrollSnap + (1 - scrollProgress);
                }
              }
            });
          }

          const tweenValue = 1 - Math.abs(diffToTarget * tweenFactor.current);
          const intensity = numberWithinRange(tweenValue, 0, 1);
          const scale = 0.86 + intensity * 0.14;
          const opacity = 0.52 + intensity * 0.48;
          const rotate = numberWithinRange(diffToTarget * -6, -3, 3);

          const node = api.slideNodes()[slideIndex];
          if (!node) return;
          node.style.setProperty("--slide-scale", String(scale));
          node.style.setProperty("--slide-opacity", String(opacity));
          node.style.setProperty("--slide-rotate", `${rotate}deg`);
        }
      });
    });
  }, []);

  const onSelect = useCallback((api: EmblaCarouselType) => {
    setSelected(api.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    setTweenFactor(emblaApi);
    tweenSlides(emblaApi);
    onSelect(emblaApi);

    emblaApi
      .on("reInit", setTweenFactor)
      .on("reInit", tweenSlides)
      .on("reInit", onSelect)
      .on("scroll", tweenSlides)
      .on("slideFocus", tweenSlides)
      .on("select", onSelect)
      .on("pointerDown", () => setDragging(true))
      .on("pointerUp", () => setDragging(false));
  }, [emblaApi, onSelect, setTweenFactor, tweenSlides]);

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();
  const scrollTo = (index: number) => emblaApi?.scrollTo(index);

  const dotCount = Math.min(5, games.length);
  const activeDot =
    games.length <= 1
      ? 0
      : Math.round((selected / Math.max(games.length - 1, 1)) * (dotCount - 1));

  return (
    <section id="juegos" className="section-space overflow-hidden bg-surface">
      <Container>
        <FadeIn>
          <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8 lg:mb-9">
            <h2 className="font-display text-h2 font-bold text-ink">
              {dictionary.games.title}
            </h2>

            <div className="mb-0.5 flex items-center gap-3">
              <a
                href="#juegos"
                className="mr-1 hidden items-center gap-2 text-[14px] font-semibold text-brand transition-opacity duration-200 hover:opacity-70 sm:inline-flex"
              >
                {dictionary.games.viewAll}
                <ArrowRight size={15} aria-hidden />
              </a>

              <div className="hidden items-center gap-2 md:flex">
                <button
                  type="button"
                  onClick={scrollPrev}
                  aria-label="Previous"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink transition-all duration-200 hover:scale-[1.04] hover:border-brand hover:text-brand active:scale-95"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={scrollNext}
                  aria-label="Next"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink transition-all duration-200 hover:scale-[1.04] hover:border-brand hover:text-brand active:scale-95"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>

      <div
        className={cn(
          "overflow-hidden touch-pan-y [perspective:1200px]",
          dragging ? "cursor-grabbing" : "cursor-grab",
        )}
        ref={emblaRef}
      >
        <div className="flex touch-pan-y">
          {games.map((game, index) => (
            <div
              key={game.id}
              className="games-coverflow-slide min-w-0 shrink-0 grow-0 basis-[min(78vw,310px)] px-[8px] sm:basis-[40%] sm:px-[10px] md:basis-[28%] lg:basis-[20%] xl:basis-[18%]"
            >
              <div className="h-full [transform-style:preserve-3d]">
                <GameCard
                  game={game}
                  locale={locale}
                  dictionary={dictionary}
                  featured={index === selected}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className="mt-6 flex justify-center gap-2.5 sm:mt-7"
        role="tablist"
        aria-label="Games pages"
      >
        {Array.from({ length: dotCount }).map((_, index) => {
          const isActive = index === activeDot;
          return (
            <button
              key={index}
              type="button"
              onClick={() =>
                scrollTo(
                  Math.round(
                    (index / Math.max(dotCount - 1, 1)) * (games.length - 1),
                  ),
                )
              }
              className={cn(
                "transition-all duration-200",
                isActive
                  ? "brand-angle-indicator"
                  : "h-1.5 w-1.5 rounded-full bg-border hover:bg-brand/40",
              )}
              aria-label={`Page ${index + 1}`}
              aria-current={isActive ? "true" : undefined}
            />
          );
        })}
      </div>
    </section>
  );
}
