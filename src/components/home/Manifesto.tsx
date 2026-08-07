"use client";

import { FadeIn } from "@/components/shared/FadeIn";
import { Container } from "@/components/ui/Container";
import type { Dictionary } from "@/i18n/dictionaries/types";

interface ManifestoProps {
  dictionary: Dictionary;
}

export function Manifesto({ dictionary }: ManifestoProps) {
  const pillars = [
    {
      title: dictionary.manifesto.items.simple.title,
      body: dictionary.manifesto.items.simple.description,
    },
    {
      title: dictionary.manifesto.items.fun.title,
      body: dictionary.manifesto.items.fun.description,
    },
    {
      title: dictionary.manifesto.items.memorable.title,
      body: dictionary.manifesto.items.memorable.description,
    },
  ];

  return (
    <section className="section-space-tight bg-surface">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 xl:gap-20">
          <FadeIn>
            <h2 className="max-w-[11ch] font-display font-bold text-ink text-[clamp(32px,4.2vw,56px)] leading-[1.05] tracking-[-0.04em]">
              <span className="block">{dictionary.manifesto.line1}</span>
              <span className="block">{dictionary.manifesto.line2}</span>
            </h2>
          </FadeIn>

          <div className="space-y-0">
            {pillars.map((pillar, index) => (
              <FadeIn key={pillar.title} delay={0.05 * (index + 1)}>
                <div
                  className={
                    index < pillars.length - 1
                      ? "mb-6 border-b border-border/80 pb-6 sm:mb-7 sm:pb-7"
                      : ""
                  }
                >
                  <div className="grid grid-cols-[auto_1fr] gap-x-4">
                    <span
                      aria-hidden
                      className="mt-2.5 h-[2px] w-4 bg-brand sm:mt-3 sm:w-5"
                    />
                    <div>
                      <h3 className="font-display text-[clamp(22px,2.2vw,30px)] font-bold tracking-[-0.03em] text-ink">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 max-w-[34ch] text-[15px] leading-relaxed text-subtle sm:text-[16px]">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
