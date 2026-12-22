import { MessageCircle, Phone, MapPin, Clock } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import type { SiteTranslations } from '../data/translations';

interface FooterProps {
  t: SiteTranslations;
}

export function Footer({ t }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B2545] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column with full uploaded logo */}
          <div className="md:col-span-5">
            <div className="flex items-start gap-4">
              <BrandLogo variant="full" className="h-20 w-20 shrink-0 shadow-sm" />
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-white">
                  {CLINIC_INFO.name}
                </p>
                <p className="mt-1 text-sm font-medium text-[#5EEAD4]">
                  {t.tagline}
                </p>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#CBD5E1]">
                  {t.footer.description}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-white">{t.footer.clinicTitle}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#emergency" className="transition-colors hover:text-white">
                  {t.nav.emergency}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="transition-colors hover:text-white">
                  {t.bookingSection.kicker}
                </a>
              </li>
              <li>
                <a href="#insurance" className="transition-colors hover:text-white">
                  {t.nav.insurance}
                </a>
              </li>
              <li>
                <a href="#location" className="transition-colors hover:text-white">
                  {t.nav.location}
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-white">{t.footer.visitTitle}</p>
            <ul className="mt-4 space-y-3 text-sm text-[#CBD5E1]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" aria-hidden="true" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" aria-hidden="true" />
                <span className="tabular-nums">{t.hoursShort}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" aria-hidden="true" />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="transition-colors hover:text-white tabular-nums"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
            </ul>

            <a
              href={buildWhatsAppUrl(t.footer.chatMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.footer.chatBtn}</span>
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {CLINIC_INFO.name}. {t.footer.rights}
          </p>
          <p>{t.footer.bottomLine}</p>
        </div>
      </div>
    </footer>
  );
}
