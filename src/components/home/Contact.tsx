"use client";

import { FadeIn } from "@/components/shared/FadeIn";
import { Container } from "@/components/ui/Container";
import type { Dictionary } from "@/i18n/dictionaries/types";

interface ContactProps {
  dictionary: Dictionary;
}

export function Contact({ dictionary }: ContactProps) {
  const copy = dictionary.contact;

  return (
    <section id="contacto" className="bg-surface py-12 sm:py-14 lg:py-16">
      <Container>
        <FadeIn>
          <div className="max-w-[480px]">
            <h2 className="font-display text-[clamp(28px,3vw,40px)] font-bold tracking-[-0.035em] text-ink">
              {copy.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-subtle sm:text-[16px]">
              {copy.body}
            </p>
            <a
              href={`mailto:${dictionary.footer.email}`}
              className="mt-5 inline-block text-[16px] font-medium text-brand transition-opacity duration-200 hover:opacity-70 sm:text-[17px]"
            >
              {dictionary.footer.email}
            </a>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
