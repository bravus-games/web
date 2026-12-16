"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { Container } from "@/components/ui/Container";
import type {
  LegalBlock,
  LegalDocument,
  LegalInline,
  LegalSection,
  PrivacyDocument,
  PrivacyGame,
} from "@/content/legal/types";

interface LegalPageContentProps {
  document: LegalDocument | PrivacyDocument;
}

function InlineText({ parts }: { parts: LegalInline[] }) {
  return (
    <>
      {parts.map((part, index) => {
        if (typeof part === "string") {
          return <span key={index}>{part}</span>;
        }

        if (part.href.startsWith("mailto:") || part.external) {
          return (
            <a
              key={index}
              href={part.href}
              className="font-medium text-brand transition-opacity duration-200 hover:opacity-70"
              {...(part.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {part.text}
            </a>
          );
        }

        return (
          <Link
            key={index}
            href={part.href}
            className="font-medium text-brand transition-opacity duration-200 hover:opacity-70"
          >
            {part.text}
          </Link>
        );
      })}
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (block.type === "h3") {
    return (
      <h3 className="mt-6 font-display text-[18px] font-semibold tracking-[-0.02em] text-ink first:mt-0 sm:text-[19px]">
        {block.text}
      </h3>
    );
  }

  if (block.type === "ul") {
    return (
      <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-subtle marker:text-brand sm:text-[17px] sm:leading-[1.75]">
        {block.items.map((item, index) => (
          <li key={index}>
            <InlineText parts={item} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <p className="mt-3 text-[15px] leading-relaxed text-subtle first:mt-0 sm:text-[17px] sm:leading-[1.75]">
      <InlineText parts={block.content} />
    </p>
  );
}

function SectionContent({
  sections,
  headingLevel = 3,
}: {
  sections: LegalSection[];
  headingLevel?: 3 | 4;
}) {
  return (
    <div className="space-y-8 sm:space-y-10">
      {sections.map((section) => (
        <section key={section.title}>
          {headingLevel === 3 ? (
            <h3 className="font-display text-[18px] font-semibold tracking-[-0.02em] text-ink sm:text-[20px]">
              {section.title}
            </h3>
          ) : (
            <h4 className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink sm:text-[19px]">
              {section.title}
            </h4>
          )}
          <div className="mt-3 space-y-3">
            {section.blocks.map((block, index) => (
              <Block key={`${section.title}-${index}`} block={block} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function PrivacyGameAccordion({
  game,
  defaultOpen,
}: {
  game: PrivacyGame;
  defaultOpen: boolean;
}) {
  return (
    <details
      id={game.id}
      open={defaultOpen}
      className="group scroll-mt-24 overflow-hidden rounded-[20px] border border-border bg-white shadow-[0_8px_32px_rgba(11,16,32,0.04)] open:border-brand/25"
    >
      <summary className="flex cursor-pointer list-none items-center gap-4 p-4 outline-none transition-colors hover:bg-muted/70 focus-visible:bg-muted/70 sm:gap-5 sm:p-6 [&::-webkit-details-marker]:hidden">
        <Image
          src={game.icon}
          alt={game.iconAlt}
          width={56}
          height={70}
          className="h-[62px] w-[50px] shrink-0 rounded-lg object-cover sm:h-[70px] sm:w-[56px]"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="font-display text-[19px] font-semibold tracking-[-0.025em] text-ink sm:text-[22px]">
              {game.name}
            </h3>
            <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold text-subtle">
              {game.version}
            </span>
          </div>
          <span className="mt-1 block text-[13px] leading-relaxed text-subtle sm:text-[14px]">
            {game.productLine} <span aria-hidden="true">·</span> {game.platform}
          </span>
        </div>
        <span
          aria-hidden="true"
          className="ml-auto grid h-9 w-9 shrink-0 place-items-center rounded-full bg-muted text-brand transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path
              d="m6 9 6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </summary>

      <div className="border-t border-border px-4 pb-6 pt-5 sm:px-7 sm:pb-8 sm:pt-6">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {game.summary.map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-muted px-3.5 py-3 sm:min-h-[94px]"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-brand">
                {item.label}
              </p>
              <p className="mt-1 text-[13px] leading-snug text-ink sm:text-[14px]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <SectionContent sections={game.sections} headingLevel={4} />
        </div>
      </div>
    </details>
  );
}

function isPrivacyDocument(
  document: LegalDocument | PrivacyDocument,
): document is PrivacyDocument {
  return "commonSections" in document && "games" in document;
}

function PrivacyPageContent({ document }: { document: PrivacyDocument }) {
  useEffect(() => {
    const openAnchoredGame = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const target = globalThis.document.getElementById(id);
      if (!(target instanceof HTMLDetailsElement)) return;

      target.open = true;
      target.scrollIntoView({ block: "start" });
    };

    openAnchoredGame();
    window.addEventListener("hashchange", openAnchoredGame);
    return () => window.removeEventListener("hashchange", openAnchoredGame);
  }, []);

  return (
    <main className="bg-surface py-12 sm:py-16 lg:py-20">
      <Container className="max-w-[900px]">
        <h1 className="font-display text-[clamp(32px,4vw,48px)] font-bold tracking-[-0.035em] text-ink">
          {document.title}
        </h1>
        <p className="mt-3 text-[14px] text-subtle sm:text-[15px]">
          {document.updated}
        </p>

        <div className="mt-9 sm:mt-11">
          <SectionContent sections={document.commonSections} />
        </div>

        <section className="mt-12 sm:mt-16" aria-labelledby="privacy-games-heading">
          <h2
            id="privacy-games-heading"
            className="font-display text-[clamp(22px,2.4vw,28px)] font-semibold tracking-[-0.025em] text-ink"
          >
            {document.gamesHeading}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-subtle sm:text-[16px]">
            {document.games.length > 0
              ? document.gamesDescription
              : document.emptyGamesMessage}
          </p>
          <div className="mt-5 space-y-4">
            {document.games.map((game) => (
              <PrivacyGameAccordion
                key={game.id}
                game={game}
                defaultOpen={document.games.length === 1}
              />
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}

export function LegalPageContent({ document }: LegalPageContentProps) {
  if (isPrivacyDocument(document)) {
    return <PrivacyPageContent document={document} />;
  }

  return (
    <main className="bg-surface py-14 sm:py-16 lg:py-20">
      <Container className="max-w-[860px]">
        <h1 className="font-display text-[clamp(32px,4vw,48px)] font-bold tracking-[-0.035em] text-ink">
          {document.title}
        </h1>
        <p className="mt-3 text-[14px] text-subtle sm:text-[15px]">
          {document.updated}
        </p>

        <div className="mt-10 space-y-10 sm:mt-12 sm:space-y-12">
          {document.sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-[clamp(22px,2.4vw,28px)] font-semibold tracking-[-0.025em] text-ink">
                {section.title}
              </h2>
              <div className="mt-4">
                {section.blocks.map((block, index) => (
                  <Block key={`${section.title}-${index}`} block={block} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </main>
  );
}
