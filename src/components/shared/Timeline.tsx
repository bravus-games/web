import { cn } from "@/lib/utils";

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  meta?: string;
}

interface TimelineProps {
  items: TimelineItem[];
  variant?: "horizontal" | "vertical";
  className?: string;
}

export function Timeline({
  items,
  variant = "horizontal",
  className,
}: TimelineProps) {
  if (variant === "vertical") {
    return (
      <ol className={cn("relative space-y-10", className)}>
        <div className="absolute bottom-0 left-[11px] top-0 w-px bg-border sm:left-[15px]" />
        {items.map((item) => (
          <li
            key={item.id}
            className="relative grid gap-4 pl-10 sm:grid-cols-[120px_1fr] sm:pl-12"
          >
            <div className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-surface ring-1 ring-border sm:h-8 sm:w-8">
              <span className="h-2 w-2 rounded-full bg-brand" />
            </div>
            {item.meta ? (
              <p className="font-display text-2xl font-semibold tracking-tight text-ink">
                {item.meta}
              </p>
            ) : null}
            <div>
              <p className="text-sm font-medium text-ink">{item.title}</p>
              {item.description ? (
                <p className="mt-1 text-sm text-subtle">{item.description}</p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol
      className={cn(
        "grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4",
        className,
      )}
    >
      {items.map((item, index) => (
        <li key={item.id} className="relative flex h-full flex-col">
          <div className="mb-4 flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface text-sm font-semibold text-brand ring-1 ring-border">
              {index + 1}
            </span>
          </div>
          <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
            {item.title}
          </h3>
          {item.description ? (
            <p className="mt-2 text-sm leading-relaxed text-subtle">
              {item.description}
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
