import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import {
  LANGUAGE_OPTIONS,
  type Language,
  type SiteTranslations,
} from '../data/translations';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: SiteTranslations;
}

export function Header({ language, onLanguageChange, t }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.emergency, href: '#emergency' },
    { label: t.nav.insurance, href: '#insurance' },
    { label: t.nav.location, href: '#location' },
  ];

  const headerBookUrl = buildWhatsAppUrl(t.hero.whatsappGreeting);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#DBE8E8] bg-white/95 backdrop-blur-md'
          : 'border-b border-transparent bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-5 md:h-[74px] md:gap-6 md:px-8">
        {/* Zone 1: Brand mark + single-line wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2 sm:gap-2.5"
          aria-label={t.nav.homeAria}
        >
          <BrandLogo variant="mark" className="h-9 w-9 md:h-10 md:w-10" />
          <span className="font-display text-[15px] font-bold tracking-tight text-[#0B2545] whitespace-nowrap sm:text-[17px]">
            {CLINIC_INFO.name}
          </span>
        </a>

        {/* Zone 2: Inline desktop navigation links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#334155]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 rounded py-1 text-[#334155] underline-offset-8 decoration-[#0D9488] decoration-2 transition-colors hover:text-[#0B2545] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language toggle + Primary CTA + Mobile menu button */}
        <div className="flex shrink-0 items-center gap-2 md:gap-3">
          {/* Working EN | RW | FR Segmented Switcher */}
          <div
            role="group"
            aria-label={t.nav.languageAria}
            className="inline-flex shrink-0 items-center rounded-lg border border-[#DBE8E8] bg-[#F4F9F9] p-0.5"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLanguageChange(opt.code)}
                  aria-pressed={active}
                  title={opt.nativeName}
                  className={`min-h-[34px] min-w-[34px] shrink-0 whitespace-nowrap rounded-md px-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] sm:min-w-[36px] sm:px-2.5 ${
                    active
                      ? 'bg-[#0B2545] text-white'
                      : 'text-[#475569] hover:text-[#0B2545]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <a
            href={headerBookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#115E59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2 xl:px-5"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.bookBtn}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DBE8E8] bg-white text-[#0B2545] transition-colors hover:bg-[#F4F9F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet slide-down drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#DBE8E8] bg-white px-5 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#0B2545] transition-colors hover:bg-[#F4F9F9]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#DBE8E8] pt-4">
            <a
              href={headerBookUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.bookBtn}</span>
            </a>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-[#DBE8E8] px-5 py-3 text-sm font-semibold text-[#0B2545] transition-colors hover:bg-[#F4F9F9] tabular-nums"
            >
              {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
