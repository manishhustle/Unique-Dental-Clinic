import { useState, useEffect } from 'react';
import {
  MessageCircle,
  Phone,
  Clock,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';
import { Header } from './components/Header';
import { WhatsAppBot } from './components/WhatsAppBot';
import { ServicesSection } from './components/ServicesSection';
import { BookingSteps } from './components/BookingSteps';
import { InsuranceSection } from './components/InsuranceSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { CLINIC_INFO, buildWhatsAppUrl } from './data/clinicData';
import { TRANSLATIONS, type Language } from './data/translations';

const HIGHLIGHT_ICONS = [Clock, HeartHandshake, ShieldCheck, Sparkles];
const STORAGE_KEY = 'unique_dental_lang';

function readInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'rw' || saved === 'fr') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.htmlTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors
    }
  }, [language, t.htmlTitle]);

  const heroBookUrl = buildWhatsAppUrl(t.hero.whatsappGreeting);

  return (
    <div id="top" className="min-h-screen bg-white text-[#0B2545]">
      <Header language={language} onLanguageChange={setLanguage} t={t} />

      <main>
        {/* Hero Section + Interactive 24/7 WhatsApp Booking Bot */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F9F9] via-[#F7FBFB] to-white pb-16 pt-12 md:pb-20 md:pt-16">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Reassuring Proposition */}
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-sm font-medium text-[#0F766E]">
                  {t.tagline} · {CLINIC_INFO.address}
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.09] tracking-tight text-[#0B2545]">
                  {t.hero.headline}
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#475569] md:text-lg">
                  {t.hero.subheadline}
                </p>

                <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={heroBookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0F766E] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[#115E59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2"
                  >
                    <MessageCircle className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                    <span>{t.hero.primaryCta}</span>
                  </a>

                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#CBD5E1] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0B2545] transition-colors duration-150 hover:border-[#0B2545]/40 hover:bg-[#F4F9F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                    <span>{t.hero.secondaryCta}</span>
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#DBE8E8] pt-6 text-sm text-[#475569]">
                  <span className="font-medium text-[#0B2545] tabular-nums">
                    {t.hoursShort}
                  </span>
                  <span aria-hidden="true" className="text-[#CBD5E1]">
                    ·
                  </span>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="transition-colors hover:text-[#0F766E] tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                  <span aria-hidden="true" className="text-[#CBD5E1]">
                    ·
                  </span>
                  <span>{t.hero.metaPayment}</span>
                </div>
              </div>

              {/* Right Column: Interactive 24/7 WhatsApp Booking Bot */}
              <div className="lg:col-span-6 lg:pl-4">
                <WhatsAppBot t={t} />
              </div>
            </div>

            {/* Full-Width Highlights Strip Below Hero Split */}
            <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#DBE8E8] pt-10 sm:grid-cols-2 lg:grid-cols-4">
              {t.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx] ?? Sparkles;
                return (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DBE8E8] bg-white text-[#0F766E]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-[15px] font-semibold text-[#0B2545]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-sm leading-snug text-[#475569]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <ServicesSection t={t} />
        <BookingSteps t={t} />
        <InsuranceSection t={t} />
        <LocationSection t={t} />
      </main>

      <Footer t={t} />
    </div>
  );
}
