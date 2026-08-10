"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { FloatingCollage } from "@/components/home/FloatingCollage";
import type { Dictionary } from "@/i18n/dictionaries/types";

interface HeroProps {
  dictionary: Dictionary;
}

export function Hero({ dictionary }: HeroProps) {
  const hasSecondaryLine =
    Boolean(dictionary.hero.titleLine2) ||
    Boolean(dictionary.hero.titleLine2a) ||
    Boolean(dictionary.hero.titleLine2b);

  return (
    <section className="relative overflow-hidden bg-surface">
      <Container className="flex flex-col justify-center py-8 sm:py-10 lg:min-h-[calc(100svh-84px)] lg:max-h-[880px] lg:py-6">
        <div className="grid items-center gap-7 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8 xl:gap-12">
          <div className="relative z-10 max-w-[560px]">
            <FadeIn immediate>
              <h1 className="font-display font-bold text-ink text-[clamp(40px,11vw,50px)] leading-[0.96] tracking-[-0.045em] sm:text-[clamp(50px,6vw,64px)] lg:text-[clamp(64px,5.4vw,88px)]">
                <span className="block">{dictionary.hero.titleLine1}</span>
                {hasSecondaryLine ? (
                  <>
                    <span className="block sm:hidden">
                      {dictionary.hero.titleLine2a}
                      {dictionary.hero.titleLine2b ? (
                        <>
                          <br />
                          {dictionary.hero.titleLine2b}
                        </>
                      ) : null}
                    </span>
                    {dictionary.hero.titleLine2 ? (
                      <span className="hidden sm:block">
                        {dictionary.hero.titleLine2}
                      </span>
                    ) : null}
                  </>
                ) : null}
                <span className="block text-brand">
                  {dictionary.hero.titleHighlight}
                </span>
              </h1>
            </FadeIn>

            <FadeIn immediate delay={0.06}>
              <p className="mt-5 max-w-[460px] text-[16px] leading-[1.55] text-subtle sm:mt-6 sm:text-[17px] lg:text-[18px]">
                {dictionary.hero.subtitle}
              </p>
            </FadeIn>

            <FadeIn immediate delay={0.1}>
              <div className="mt-7 sm:mt-8">
                <Button href="#juegos" size="lg">
                  {dictionary.hero.cta}
                  <ArrowRight size={17} aria-hidden />
                </Button>
              </div>
            </FadeIn>
          </div>

          <FadeIn
            immediate
            delay={0.08}
            className="flex justify-center lg:justify-end"
          >
            <div className="w-[min(86vw,390px)] lg:w-full lg:max-w-none">
              <FloatingCollage />
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
