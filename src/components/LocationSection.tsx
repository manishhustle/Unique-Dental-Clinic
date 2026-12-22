import { useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import type { SiteTranslations } from '../data/translations';

interface LocationSectionProps {
  t: SiteTranslations;
}

export function LocationSection({ t }: LocationSectionProps) {
  const loc = t.locationSection;
  const [copiedField, setCopiedField] = useState<'address' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'address' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const directionsUrl = buildWhatsAppUrl(loc.whatsappMsg);

  return (
    <section id="location" className="bg-[#F4F9F9] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left Clinic Details Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#DBE8E8] bg-white p-7 md:p-10 lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#0F766E]">{loc.kicker}</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B2545]">
                {loc.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
                {loc.body}
              </p>

              <div className="mt-8 space-y-6 border-t border-[#E6F0F0] pt-7">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0F766E]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#64748B]">
                      {loc.addressLabel}
                    </p>
                    <p className="mt-0.5 font-display text-base font-semibold text-[#0B2545]">
                      {CLINIC_INFO.address}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopy(CLINIC_INFO.address, 'address')}
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#0F766E] hover:text-[#115E59]"
                    >
                      {copiedField === 'address' ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{loc.addressCopied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{loc.copyAddress}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* 24/7 Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B2545] text-white">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#64748B]">
                      {loc.hoursLabel}
                    </p>
                    <p className="mt-0.5 font-display text-base font-semibold text-[#0B2545] tabular-nums">
                      {loc.hoursValue}
                    </p>
                    <p className="mt-1 text-sm text-[#475569]">{t.hoursDetail}</p>
                  </div>
                </div>

                {/* Phone & WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0F766E]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#64748B]">
                      {loc.phoneLabel}
                    </p>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="mt-0.5 block font-display text-base font-semibold text-[#0B2545] hover:text-[#0F766E] tabular-nums"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CLINIC_INFO.phoneDisplay, 'phone')}
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#0F766E] hover:text-[#115E59]"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{loc.phoneCopied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{loc.copyPhone}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{loc.whatsappBtn}</span>
              </a>
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0B2545] transition-colors hover:bg-[#F4F9F9] tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                <span>{loc.callBtn}</span>
              </a>
            </div>
          </div>

          {/* Right Free HTML Google Maps Embed Iframe */}
          <div className="flex flex-col overflow-hidden rounded-3xl border border-[#DBE8E8] bg-white lg:col-span-7">
            <div className="relative min-h-[360px] flex-1 bg-[#E6F0F0] lg:min-h-[460px]">
              <iframe
                title={loc.mapTitle}
                src={CLINIC_INFO.mapEmbedUrl}
                className="h-full min-h-[360px] w-full border-0 lg:min-h-[460px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="flex flex-col gap-3 border-t border-[#DBE8E8] bg-white px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-[#334155]">
                <span className="font-semibold text-[#0B2545]">KN 102 St</span>
                <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">
                  ·
                </span>
                <span>Kigali, Rwanda</span>
              </div>
              <a
                href={CLINIC_INFO.mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#0F766E] transition-colors hover:text-[#115E59]"
              >
                <span>{loc.openMaps}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
