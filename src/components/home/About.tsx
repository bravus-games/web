"use client";

import Image from "next/image";
import { FadeIn } from "@/components/shared/FadeIn";
import { Container } from "@/components/ui/Container";
import type { Dictionary } from "@/i18n/dictionaries/types";

interface AboutProps {
  dictionary: Dictionary;
}

export function About({ dictionary }: AboutProps) {
  const paragraphs = dictionary.about.body.split("\n\n").filter(Boolean);

  return (
    <section id="estudio" className="section-space-tight bg-muted">
      <Container>
        <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          <FadeIn className="order-1">
            <div className="max-w-[520px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-brand">
                {dictionary.about.label}
              </p>
              <h2 className="mt-3 font-display font-bold text-ink text-[clamp(28px,3.4vw,44px)] leading-[1.08] tracking-[-0.035em]">
                {dictionary.about.title}
              </h2>
              <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-subtle sm:text-[16px] sm:leading-[1.65]">
                {paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.08} className="order-2">
            <div className="relative mx-auto flex h-[220px] w-full max-w-[280px] items-center justify-center sm:h-[240px] sm:max-w-[300px] lg:h-[280px] lg:max-w-[320px]">
              <div
                aria-hidden
                className="brand-angle-clip absolute left-[4%] top-[10%] h-12 w-11 bg-brand sm:h-14 sm:w-12"
              />
              <div
                aria-hidden
                className="absolute bottom-[14%] right-[6%] h-9 w-9 rounded-full bg-brand-secondary sm:h-10 sm:w-10"
              />
              <div
                aria-hidden
                className="absolute right-[16%] top-[18%] h-2.5 w-14 -rotate-[14deg] bg-ink sm:w-16"
              />

              <div className="relative h-[170px] w-[170px] sm:h-[180px] sm:w-[180px] lg:h-[240px] lg:w-[240px]">
                <Image
                  src="/logo-icon-blue.png"
                  alt="Bravus"
                  fill
                  className="object-contain"
                  sizes="240px"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
