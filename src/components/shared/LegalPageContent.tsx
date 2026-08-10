import Link from "next/link";
import { Container } from "@/components/ui/Container";
import type { LegalBlock, LegalDocument, LegalInline } from "@/content/legal/types";

interface LegalPageContentProps {
  document: LegalDocument;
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

export function LegalPageContent({ document }: LegalPageContentProps) {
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
