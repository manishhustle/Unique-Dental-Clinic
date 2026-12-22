import { useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Award,
  Cpu,
  UserCheck,
  Sofa,
  CalendarClock,
  Handshake,
  Maximize2,
  X,
} from 'lucide-react';
import { clientConfig } from '../clientConfig';
import { AppLink } from '../lib/router';
import {
  CORE_VALUES,
  FACILITY_GALLERY,
  FAQ_ITEMS,
  HOME_SERVICES,
  SITE_MEDIA,
  WHY_CHOOSE_US,
  type FacilityImage,
} from '../data/siteContent';

const WHY_ICONS = [Award, Cpu, UserCheck, Sofa, CalendarClock, Handshake];

export function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxImage, setLightboxImage] = useState<FacilityImage | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Auto-advance the hero facility slideshow gently every 5s
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % FACILITY_GALLERY.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!lightboxImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage]);

  const handlePrevSlide = () => {
    setActiveSlide((prev) =>
      prev === 0 ? FACILITY_GALLERY.length - 1 : prev - 1,
    );
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) =>
      prev === FACILITY_GALLERY.length - 1 ? 0 : prev + 1,
    );
  };

  const markFailed = (src: string) =>
    setFailedImages((prev) => ({ ...prev, [src]: true }));

  return (
    <div className="min-h-screen bg-[#f7fafc]">
      {/* 1. Hero Split Slideshow Section (exact smileavenue.rw 40% blue gradient / 60% 7-photo slideshow) */}
      <section className="relative flex min-h-screen flex-col overflow-hidden lg:flex-row">
        {/* Left 40% Deep Ocean Blue Panel */}
        <div className="relative flex flex-col justify-center bg-[linear-gradient(135deg,#061b2c_0%,#0a3a5f_50%,#0d4d7a_100%)] px-6 pb-20 pt-[calc(var(--header-h)+2.75rem)] sm:px-10 lg:flex-[0_0_42%] lg:px-12 lg:pb-24 lg:pt-[calc(var(--header-h)+2.5rem)]">
          <div className="relative z-10 mx-auto w-full max-w-[560px]">
            <h1 className="font-display text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-[1.18] text-white [text-shadow:0_4px_10px_rgba(0,0,0,0.3)]">
              Welcome to {clientConfig.clinicName}
            </h1>

            <p className="mt-5 text-[1.125rem] leading-[1.6] text-white/95">
              Where exceptional dental care meets compassionate service and
              cutting-edge technology
            </p>

            {/* Translucent Feature Callout Card */}
            <div className="sa-hero-callout mt-8 rounded-r-lg border-l-4 border-white bg-white/[0.08] p-6 text-white backdrop-blur-[10px]">
              <strong className="mb-2 block font-sans text-[1.35rem] font-bold">
                Advanced Diagnostic Equipment
              </strong>
              <p className="text-[1rem] leading-[1.7] text-white/90">
                Our cutting-edge diagnostic tools ensure accurate assessments and
                personalized treatment plans tailored to your unique dental needs.
              </p>
            </div>

            <div className="mt-8">
              <AppLink
                to={clientConfig.bookingUrl}
                className="inline-flex min-h-[54px] items-center justify-center rounded-full bg-white px-10 py-4 text-[15px] font-bold uppercase tracking-[0.1em] text-[#1C77B7] shadow-[0_8px_20px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f0f0f0] hover:shadow-[0_12px_28px_rgba(0,0,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ac7f7]"
              >
                Book Your Appointment
              </AppLink>
            </div>
          </div>

          {/* Bottom soft fade into page background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[110px] bg-[linear-gradient(to_bottom,transparent_0%,rgba(247,250,252,0.25)_45%,rgba(247,250,252,0.65)_75%,#f7fafc_100%)] lg:h-[140px]"
          />
        </div>

        {/* Right 60% Full-Bleed 7-Photo Facility Slideshow */}
        <div className="relative min-h-[380px] flex-1 overflow-hidden bg-[#0a3a5f] lg:min-h-screen">
          {FACILITY_GALLERY.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  isActive ? 'z-[1] opacity-100' : 'z-0 opacity-0'
                }`}
              >
                {failedImages[slide.src] ? (
                  <div className="flex h-full w-full items-center justify-center bg-[#0a3a5f] text-white">
                    <span className="font-display text-xl">{slide.label}</span>
                  </div>
                ) : (
                  <img
                    src={slide.src}
                    alt={slide.label}
                    referrerPolicy="no-referrer"
                    onError={() => markFailed(slide.src)}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            );
          })}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#061b2c]/55 via-transparent to-[#061b2c]/25"
          />

          {/* Slide Controls */}
          <div className="absolute inset-x-6 bottom-6 z-[3] flex items-end justify-between gap-4 sm:inset-x-8 sm:bottom-8">
            <div className="rounded-xl bg-[#061b2c]/65 px-4 py-2.5 text-white backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#7ac7f7] tabular-nums">
                {activeSlide + 1} / {FACILITY_GALLERY.length}
              </p>
              <p className="mt-0.5 text-sm font-semibold">
                {FACILITY_GALLERY[activeSlide].label}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0f3e55] shadow-md transition-colors hover:bg-[#1C77B7] hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0f3e55] shadow-md transition-colors hover:bg-[#1C77B7] hover:text-white"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Bottom soft fade into page background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-16 bg-[linear-gradient(to_bottom,transparent_0%,rgba(247,250,252,0.85)_100%)]"
          />
        </div>
      </section>

      {/* 2. Facility Gallery Grid (7 Slots: Dental facility 1–7) */}
      <section className="bg-[#f7fafc] px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="text-center">
            <h2 className="font-display text-[2.25rem] font-bold text-[#0f3e55] md:text-[2.75rem]">
              Our Facility Gallery
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[1.05rem] text-[#334155]/80">
              Explore our modern dental chairs, treatment rooms, and diagnostic
              equipment
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FACILITY_GALLERY.map((item, idx) => {
              const isHighlighted = idx === activeSlide;
              const isWide = idx === 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveSlide(idx);
                    setLightboxImage(item);
                  }}
                  aria-label={`View ${item.label}`}
                  className={`group relative overflow-hidden rounded-2xl border bg-white text-left shadow-[0_4px_16px_rgba(15,62,85,0.06)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C77B7] ${
                    isWide ? 'sm:col-span-2 lg:col-span-2' : ''
                  } ${
                    isHighlighted
                      ? 'border-[#1C77B7] ring-2 ring-[#1C77B7]/20'
                      : 'border-[#dbe7f0] hover:border-[#1C77B7]/60'
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#e2e8f0] ${
                      isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    {failedImages[item.src] ? (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#0f3e55]">
                        <p className="font-semibold">{item.label}</p>
                        <p className="mt-1 text-xs text-[#64748b]">{item.caption}</p>
                      </div>
                    ) : (
                      <>
                        <img
                          src={item.src}
                          alt={item.label}
                          referrerPolicy="no-referrer"
                          onError={() => markFailed(item.src)}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#061b2c]/80 via-[#061b2c]/10 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white">
                          <div>
                            <p className="text-sm font-semibold">{item.label}</p>
                            <p className="mt-0.5 text-xs text-white/80">
                              {item.caption}
                            </p>
                          </div>
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm transition-colors group-hover:bg-[#1C77B7]">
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
      </section>

      {/* 3. Our Mission, Vision, and Values */}
      <section className="bg-white px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="text-center">
            <h2 className="font-display text-[2.25rem] font-bold text-[#0f3e55] md:text-[3rem]">
              Our Mission, Vision, and Values
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-6">
              <div className="rounded-xl border border-[#dbe7f0] bg-[#f7fafc] p-8 shadow-[0_2px_12px_rgba(15,62,85,0.05)]">
                <h3 className="font-display text-2xl font-bold text-[#0f3e55]">
                  Mission: Compassion & Innovation
                </h3>
                <p className="mt-3 text-[1rem] leading-[1.75] text-[#334155]">
                  Bringing brighter smiles through compassionate care, trust, and
                  innovation. At {clientConfig.clinicName}, your well-being is our
                  purpose, and your smile is our pride.
                </p>
              </div>

              <div className="rounded-xl border border-[#dbe7f0] bg-[#f7fafc] p-8 shadow-[0_2px_12px_rgba(15,62,85,0.05)]">
                <h3 className="font-display text-2xl font-bold text-[#0f3e55]">
                  Vision: Welcoming, High-Quality Care
                </h3>
                <p className="mt-3 text-[1rem] leading-[1.75] text-[#334155]">
                  To create a welcoming space for inclusive, high-quality dental
                  care. We blend modern dentistry with compassion and clear
                  communication. Our goal is to build lasting trust through every
                  patient experience.
                </p>
              </div>

              <div>
                <AppLink
                  to="/about"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#1C77B7] px-7 py-2.5 text-sm font-bold uppercase tracking-[0.06em] text-white shadow-[0_4px_12px_rgba(28,119,183,0.28)] transition-all hover:bg-[#155a8a]"
                >
                  <span>learn about us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#dbe7f0] bg-[#e2e8f0] shadow-[0_14px_38px_rgba(15,62,85,0.12)]">
                <img
                  src={SITE_MEDIA.missionPatient}
                  alt="Dental professional with patient"
                  referrerPolicy="no-referrer"
                  onError={() => markFailed(SITE_MEDIA.missionPatient)}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Core Values in Action */}
      <section className="bg-[#f7fafc] px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="text-center font-display text-[2.25rem] font-bold text-[#0f3e55] md:text-[3rem]">
            Our Core Values in Action
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {CORE_VALUES.map((val, idx) => (
              <article
                key={val.title}
                className="flex h-full flex-col rounded-xl border border-[#dbe7f0] bg-white p-8 shadow-[0_4px_16px_rgba(15,62,85,0.05)]"
              >
                <span className="text-sm font-bold text-[#1C77B7] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#0f3e55]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm font-semibold text-[#1C77B7]">
                  {val.subtitle}
                </p>
                <p className="mt-4 flex-1 text-[1rem] leading-[1.7] text-[#334155]">
                  {val.body}
                </p>
              </article>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-12 flex flex-col gap-6 rounded-2xl bg-[linear-gradient(135deg,#061b2c_0%,#0a3a5f_55%,#0d4d7a_100%)] px-8 py-10 text-white shadow-[0_14px_34px_rgba(6,27,44,0.2)] md:flex-row md:items-center md:justify-between md:px-12">
            <h3 className="font-display text-2xl font-bold text-white md:text-3xl">
              Ready to experience the difference?
            </h3>
            <AppLink
              to="/services"
              className="inline-flex min-h-[48px] w-fit shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-7 py-3 text-sm font-bold uppercase tracking-[0.06em] text-[#1C77B7] transition-all hover:bg-[#f0f9ff]"
            >
              <span>View Services & Get Started</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </section>

      {/* 5. Our Services (6-Card Overview Grid) */}
      <section className="bg-white px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="text-center">
            <h2 className="font-display text-[2.25rem] font-bold text-[#0f3e55] md:text-[3rem]">
              Our Services
            </h2>
            <p className="mt-3 text-[1.125rem] text-[#334155]/80">
              Comprehensive dental care for you and your family
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {HOME_SERVICES.map((service) => (
              <article
                key={service.title}
                className="flex h-full flex-col rounded-xl border border-[#dbe7f0] bg-white p-8 shadow-[0_4px_18px_rgba(15,62,85,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-[#1C77B7]/60 hover:shadow-[0_12px_28px_rgba(28,119,183,0.12)]"
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#eaf4fb] text-3xl"
                  aria-hidden="true"
                >
                  {service.emoji}
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-[#0f3e55]">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-[1rem] leading-[1.7] text-[#334155]">
                  {service.description}
                </p>
                <div className="mt-6 border-t border-[#e8f0f6] pt-4">
                  <AppLink
                    to="/services"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1C77B7] transition-colors hover:text-[#0f3e55]"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </AppLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us (6-Card Grid) */}
      <section className="bg-[#f7fafc] px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="text-center">
            <h2 className="font-display text-[2.25rem] font-bold text-[#0f3e55] md:text-[3rem]">
              Why Choose Us
            </h2>
            <p className="mt-3 text-[1.125rem] text-[#334155]/80">
              Experience the difference at {clientConfig.clinicName}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = WHY_ICONS[idx] ?? ShieldCheck;
              return (
                <article
                  key={item.title}
                  className="flex h-full flex-col rounded-xl border border-[#dbe7f0] bg-white p-8 shadow-[0_2px_12px_rgba(15,62,85,0.05)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf4fb] text-[#1C77B7]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#0f3e55]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.98rem] leading-[1.7] text-[#334155]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions (5-Item Accordion) */}
      <section className="bg-[#f7fafc] px-5 py-20 md:px-8 md:py-24 border-t border-[#e2edf5]">
        <div className="mx-auto max-w-[900px]">
          <div className="text-center">
            <h2 className="font-display text-[2.25rem] font-bold text-[#0f3e55] md:text-[3rem]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-[1.125rem] text-[#334155]/80">
              Answers to common questions about our dental services
            </p>
          </div>

          <div className="mt-12 space-y-5">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-xl bg-white shadow-[0_2px_10px_rgba(0,0,0,0.05)]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-7 py-6 text-left transition-colors hover:bg-[#f2f8fd]"
                  >
                    <span className="text-[1.15rem] font-bold text-[#1C77B7]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#1C77B7] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#e8f0f6] px-7 pb-7 pt-4 text-[1rem] leading-[1.8] text-[#334155]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Our Insurance Partners (exact gradient matching smileavenue.rw) */}
      <section className="bg-[linear-gradient(180deg,#f7fafc_0%,#e8f4fd_100%)] px-5 pb-20 pt-20 md:px-8">
        <div className="mx-auto max-w-[1280px] text-center">
          <h2 className="font-display text-[2.25rem] font-bold text-[#0f3e55] md:text-[2.5rem]">
            Our Insurance Partners
          </h2>
          <p className="mx-auto mt-3 max-w-[600px] text-[1.125rem] text-[#334155]/80">
            We work with leading insurance providers to make your dental care
            accessible and affordable
          </p>

          <div className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-8">
            {clientConfig.insurancePartners.map((partner) => (
              <div
                key={partner.id}
                className="flex min-w-[260px] flex-1 items-center gap-4 rounded-2xl border border-[#dbe7f0] bg-white px-7 py-6 text-left shadow-[0_6px_22px_rgba(15,62,85,0.08)]"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#0f3e55,#1C77B7)] text-lg font-extrabold text-white">
                  {partner.initials}
                </div>
                <div>
                  <p className="text-xl font-extrabold tracking-tight text-[#0f3e55]">
                    {partner.name}
                  </p>
                  <p className="mt-0.5 text-sm text-[#64748b]">
                    {partner.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#061b2c]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.label}
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#dbe7f0] px-5 py-3.5">
              <div>
                <h3 className="text-base font-bold text-[#0f3e55]">
                  {lightboxImage.label}
                </h3>
                <p className="text-xs text-[#64748b]">{lightboxImage.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close image preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0f3e55] hover:bg-[#f2f8fd]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-[#061b2c]">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.label}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
