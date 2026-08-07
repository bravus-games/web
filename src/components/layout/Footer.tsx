import Image from "next/image";
import Link from "next/link";
import { Instagram, Linkedin, Youtube } from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { Dictionary } from "@/i18n/dictionaries/types";
import type { Locale } from "@/i18n/config";

interface FooterProps {
  locale: Locale;
  dictionary: Dictionary;
}

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.9 2H22l-6.8 7.8L23 22h-6.5l-5.1-6.7L5.7 22H2.6l7.3-8.3L1 2h6.7l4.6 6.1L18.9 2Zm-1.1 18h1.8L6.3 3.9H4.4L17.8 20Z" />
    </svg>
  );
}

function TikTokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M19.6 7.2a6.7 6.7 0 0 1-3.9-1.2v7.2a5.7 5.7 0 1 1-4.9-5.6v2.9a2.8 2.8 0 1 0 2 2.7V2.1h2.8c.2 1.6 1.1 3 2.4 3.9a6.5 6.5 0 0 0 3.6 1.1v2.8c-.7 0-1.3-.1-2-.2Z" />
    </svg>
  );
}

export function Footer({ locale, dictionary }: FooterProps) {
  const navLinks = [
    { href: "#juegos", label: dictionary.footer.games },
    { href: "#estudio", label: dictionary.footer.studio },
    { href: "#contacto", label: dictionary.footer.contact },
  ];

  const legalLinks = [
    { href: `/${locale}/aviso-legal`, label: dictionary.footer.links.legalNotice },
    { href: `/${locale}/privacidad`, label: dictionary.footer.links.privacy },
    { href: `/${locale}/terminos`, label: dictionary.footer.links.terms },
    { href: `/${locale}/cookies`, label: dictionary.footer.links.cookies },
    { href: `/${locale}/soporte`, label: dictionary.footer.links.support },
  ];

  const social = [
    { key: "instagram" as const, href: "#", Icon: Instagram },
    { key: "tiktok" as const, href: "#", Icon: TikTokIcon },
    { key: "youtube" as const, href: "#", Icon: Youtube },
    { key: "x" as const, href: "#", Icon: XIcon },
    { key: "linkedin" as const, href: "#", Icon: Linkedin },
  ];

  return (
    <footer id="contacto" className="bg-footer text-white">
      <Container className="pt-12 pb-8 sm:pt-16 lg:pt-[88px] lg:pb-10">
        <h2 className="font-display max-w-[18ch] font-bold leading-[1.02] tracking-[-0.04em] text-[clamp(40px,5vw,68px)]">
          <span className="block">{dictionary.footer.closingBefore}</span>
          <span className="block text-brand-secondary">
            {dictionary.footer.closingHighlight}
          </span>
        </h2>

        <div className="mt-10 border-t border-white/10 pt-8 sm:mt-12 sm:pt-10 lg:mt-14 lg:pt-12">
          {/* Mobile brand block */}
          <div className="mb-8 lg:hidden">
            <Link
              href={`/${locale}`}
              className="relative mb-4 block h-[44px] w-[148px]"
              aria-label="Bravus Games"
            >
              <Image
                src="/logo-horizontal-white.png"
                alt="Bravus Games"
                fill
                className="object-contain object-left"
                sizes="148px"
              />
            </Link>
            <a
              href={`mailto:${dictionary.footer.email}`}
              className="text-[14px] text-white/65 transition-colors duration-200 hover:text-white"
            >
              {dictionary.footer.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-10">
            <div className="hidden lg:block">
              <Link
                href={`/${locale}`}
                className="relative mb-5 block h-[48px] w-[156px]"
                aria-label="Bravus Games"
              >
                <Image
                  src="/logo-horizontal-white.png"
                  alt="Bravus Games"
                  fill
                  className="object-contain object-left"
                  sizes="156px"
                />
              </Link>
              <a
                href={`mailto:${dictionary.footer.email}`}
                className="text-[14px] text-white/65 transition-colors duration-200 hover:text-white sm:text-[15px]"
              >
                {dictionary.footer.email}
              </a>
            </div>

            <div>
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45">
                {dictionary.footer.navLabel}
              </p>
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[14px] text-white/75 transition-colors duration-200 hover:text-white sm:text-[15px]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45">
                {dictionary.footer.legal}
              </p>
              <ul className="space-y-2.5">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-white/75 transition-colors duration-200 hover:text-white sm:text-[15px]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 lg:col-span-1">
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45">
                {dictionary.footer.socialLabel}
              </p>
              <ul className="flex flex-wrap gap-2">
                {social.map(({ key, href, Icon }) => (
                  <li key={key}>
                    <a
                      href={href}
                      aria-label={dictionary.footer.social[key]}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all duration-200 hover:border-white/35 hover:text-white hover:scale-[1.04] active:scale-95"
                    >
                      <Icon size={18} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-6 sm:mt-10">
          <p className="text-[13px] text-white/40 sm:text-[14px]">
            © {new Date().getFullYear()} {dictionary.footer.rights}
          </p>
          <span
            aria-hidden
            className="brand-angle-indicator hidden opacity-80 sm:block"
          />
        </div>
      </Container>
    </footer>
  );
}
