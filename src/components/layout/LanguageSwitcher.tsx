"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeLabels, locales, type Locale } from "@/i18n/config";
import { getLocalizedLegalPath } from "@/i18n/legal-paths";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  locale: Locale;
}

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname();

  const getLocalizedPath = (nextLocale: Locale) => {
    const legalPath = getLocalizedLegalPath(pathname, nextLocale);
    if (legalPath) return legalPath;

    const segments = pathname.split("/");
    segments[1] = nextLocale;
    return segments.join("/") || `/${nextLocale}`;
  };

  return (
    <div
      className="inline-flex items-center gap-1.5 text-[14px] font-medium tracking-wide"
      role="group"
      aria-label="Language"
    >
      {locales.map((item, index) => {
        const active = item === locale;
        return (
          <span key={item} className="inline-flex items-center gap-1.5">
            {index > 0 ? (
              <span className="text-ink/25" aria-hidden>
                /
              </span>
            ) : null}
            <Link
              href={getLocalizedPath(item)}
              hrefLang={item}
              className={cn(
                "transition-colors",
                active ? "text-ink" : "text-ink/35 hover:text-ink/70",
              )}
              aria-current={active ? "true" : undefined}
            >
              {localeLabels[item]}
            </Link>
          </span>
        );
      })}
    </div>
  );
}
