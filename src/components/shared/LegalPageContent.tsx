import { Container } from "@/components/ui/Container";

interface LegalPageContentProps {
  title: string;
  updated: string;
  sections: { title: string; body: string }[];
}

export function LegalPageContent({
  title,
  updated,
  sections,
}: LegalPageContentProps) {
  return (
    <main className="bg-surface py-16 sm:py-20">
      <Container className="max-w-3xl">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-subtle">{updated}</p>

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-xl font-semibold tracking-tight text-ink">
                {section.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-subtle sm:text-base">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </Container>
    </main>
  );
}
