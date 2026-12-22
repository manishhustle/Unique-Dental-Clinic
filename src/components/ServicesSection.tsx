import {
  Siren,
  Sparkles,
  Sun,
  Smile,
  ShieldCheck,
  HeartHandshake,
  ArrowUpRight,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import type { ServiceIconName, SiteTranslations } from '../data/translations';

const ICON_COMPONENTS: Record<ServiceIconName, typeof Siren> = {
  siren: Siren,
  sparkles: Sparkles,
  sun: Sun,
  smile: Smile,
  shield: ShieldCheck,
  heart: HeartHandshake,
};

interface ServicesSectionProps {
  t: SiteTranslations;
}

export function ServicesSection({ t }: ServicesSectionProps) {
  const s = t.servicesSection;
  const emergencyDispatchUrl = buildWhatsAppUrl(s.emergencyBand.whatsappMsg);

  return (
    <section id="services" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0F766E]">{s.kicker}</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B2545] md:text-4xl">
              {s.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              {s.subtext}
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(s.unsureWhatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#0F766E] underline decoration-[#0D9488]/40 underline-offset-4 transition-colors hover:text-[#115E59] hover:decoration-[#115E59]"
          >
            <span>{s.unsureLink}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* 6 Clean Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {s.items.map((service) => {
            const Icon = ICON_COMPONENTS[service.icon];
            const isEmergency = Boolean(service.isEmergency);
            return (
              <article
                key={service.id}
                className={`group flex h-full flex-col rounded-2xl border p-7 transition-colors duration-200 ${
                  isEmergency
                    ? 'border-[#0B2545]/20 bg-[#F4F9F9] hover:border-[#0B2545]/40'
                    : 'border-[#DBE8E8] bg-white hover:border-[#0D9488]/50'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      isEmergency
                        ? 'bg-[#0B2545] text-white'
                        : 'bg-[#F0FDFA] text-[#0F766E]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-display text-sm font-semibold text-[#64748B] tabular-nums">
                    {service.index}.
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-[#0B2545]">
                  {service.title}
                </h3>

                <p className="mt-1.5 text-xs font-medium text-[#0F766E]">
                  {service.subtitle}
                </p>

                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-[#475569]">
                  {service.description}
                </p>

                <div className="mt-6 flex flex-col gap-3 border-t border-[#E6F0F0] pt-5">
                  <p className="text-xs text-[#64748B]">{service.careNote}</p>
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[42px] items-center justify-between gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2 ${
                      isEmergency
                        ? 'bg-[#0B2545] text-white hover:bg-[#13355E]'
                        : 'bg-[#F4F9F9] text-[#0B2545] hover:bg-[#0F766E] hover:text-white'
                    }`}
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated 24/7 Emergency Support Band */}
        <div
          id="emergency"
          className="mt-16 scroll-mt-24 overflow-hidden rounded-3xl bg-[#0B2545] px-7 py-10 text-white md:px-12 md:py-12"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#5EEAD4]">
                {s.emergencyBand.kicker}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
                {s.emergencyBand.heading}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#CBD5E1]">
                {s.emergencyBand.body}
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B2545] transition-colors hover:bg-[#F0FDFA] tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                <span>
                  {s.emergencyBand.callPrefix} {CLINIC_INFO.phoneDisplay}
                </span>
              </a>
              <a
                href={emergencyDispatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0D9488] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{s.emergencyBand.whatsappBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
