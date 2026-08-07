"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import type { Dictionary } from "@/i18n/dictionaries/types";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

interface HeaderProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function Header({ locale, dictionary }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "#juegos", label: dictionary.nav.games },
    { href: "#estudio", label: dictionary.nav.studio },
    { href: "#contacto", label: dictionary.nav.contact },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-surface/92 backdrop-blur-md transition-colors duration-200",
        scrolled && "bg-surface/97",
      )}
    >
      <Container className="grid h-16 grid-cols-[1fr_auto] items-center md:h-[80px] md:grid-cols-[auto_1fr_auto] md:gap-10 lg:h-[84px]">
        <Link
          href={`/${locale}`}
          className="relative block h-[32px] w-[96px] justify-self-start sm:h-[34px] sm:w-[102px] md:h-[40px] md:w-[124px] lg:h-[42px] lg:w-[132px]"
          aria-label="Bravus Games"
        >
          <Image
            src="/logo-horizontal-light.png"
            alt="Bravus Games"
            fill
            priority
            className="object-contain object-left"
            sizes="132px"
          />
        </Link>

        <nav
          className="hidden items-center justify-center gap-9 lg:gap-11 md:flex"
          aria-label="Primary"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-[15px] font-medium text-ink/65 transition-colors duration-200 hover:text-ink"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden justify-self-end md:block">
          <LanguageSwitcher locale={locale} />
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center justify-self-end text-ink transition-opacity duration-200 hover:opacity-70 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      <div
        id="mobile-menu"
        className={cn(
          "border-t border-border/60 bg-surface md:hidden",
          open ? "block" : "hidden",
        )}
      >
        <Container className="flex flex-col py-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-1 py-3.5 text-[17px] font-medium text-ink transition-opacity duration-200 hover:opacity-70"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="mt-2 border-t border-border/60 pt-4 pb-2">
            <LanguageSwitcher locale={locale} />
          </div>
        </Container>
      </div>
    </header>
  );
}
