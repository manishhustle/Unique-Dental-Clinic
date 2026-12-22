import { useState, useEffect } from 'react';
import { X, ArrowUpRight, MessageCircle, Maximize2 } from 'lucide-react';
import { CLINIC_GALLERY, buildWhatsAppUrl } from '../data/clinicData';
import type { SiteTranslations } from '../data/translations';

interface BookingStepsProps {
  t: SiteTranslations;
}

export function BookingSteps({ t }: BookingStepsProps) {
  const b = t.bookingSection;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const selectedPhoto =
    selectedIndex !== null
      ? {
          src: CLINIC_GALLERY[selectedIndex].src,
          ...b.galleryCaptions[selectedIndex],
        }
      : null;

  return (
    <section id="how-it-works" className="bg-[#F4F9F9] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* How Booking Works */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0F766E]">{b.kicker}</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B2545] md:text-4xl">
              {b.heading}
            </h2>
          </div>

          <a
            href={buildWhatsAppUrl(b.ctaMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{b.cta}</span>
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {b.steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col border-t border-[#CBD5E1] pt-7"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-4xl font-bold tracking-tight text-[#0F766E] tabular-nums">
                  {step.number}.
                </span>
                <span className="text-xs font-medium text-[#64748B]">{step.meta}</span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#0B2545]">
                {step.title}
              </h3>

              <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Inside Our Clinic Gallery */}
        <div className="mt-20 border-t border-[#DBE8E8] pt-16 md:mt-24 md:pt-20">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-medium text-[#0F766E]">{b.galleryKicker}</p>
              <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0B2545] md:text-3xl">
                {b.galleryHeading}
              </h3>
            </div>
            <a
              href="#location"
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#0B2545] transition-colors hover:text-[#0F766E]"
            >
              <span>{b.galleryLink}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
            {CLINIC_GALLERY.map((photo, idx) => {
              const spanClass = idx === 0 ? 'md:col-span-6' : 'md:col-span-3';
              const hasFailed = failedImages[photo.src];
              const localized = b.galleryCaptions[idx];

              return (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => !hasFailed && setSelectedIndex(idx)}
                  className={`group relative overflow-hidden rounded-2xl border border-[#DBE8E8] bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2 ${spanClass}`}
                  aria-label={`${b.viewPhotoPrefix}: ${localized.caption}`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#E6F0F0] ${
                      idx === 0
                        ? 'aspect-[4/3] md:aspect-[16/11]'
                        : 'aspect-[4/3] md:h-full md:aspect-auto md:min-h-[260px]'
                    }`}
                  >
                    {hasFailed ? (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F0FDFA] to-[#E6F0F0] p-6 text-center text-[#0F766E]">
                        <p className="font-display text-sm font-semibold text-[#0B2545]">
                          {localized.caption}
                        </p>
                        <p className="mt-1 text-xs text-[#475569]">KN 102 St, Kigali</p>
                      </div>
                    ) : (
                      <>
                        <img
                          src={photo.src}
                          alt={localized.alt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [photo.src]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/80 via-[#0B2545]/15 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                          <div>
                            <p className="font-display text-base font-semibold leading-tight">
                              {localized.caption}
                            </p>
                            <p className="mt-1 text-xs text-white/85">{localized.detail}</p>
                          </div>
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors group-hover:bg-white/25">
                            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#071930]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.caption}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#DBE8E8] px-5 py-3.5">
              <div>
                <h4 className="font-display text-base font-semibold text-[#0B2545]">
                  {selectedPhoto.caption}
                </h4>
                <p className="text-xs text-[#64748B]">{selectedPhoto.detail}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0B2545] transition-colors hover:bg-[#F4F9F9]"
                aria-label={b.closePreview}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-[#071930]">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
