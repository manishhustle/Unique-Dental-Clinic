import { Check, ArrowRight } from 'lucide-react';
import { clientConfig, isExternalBookingUrl } from '../clientConfig';
import { AppLink } from '../lib/router';
import { DETAILED_SERVICES } from '../data/siteContent';

export function ServicesPage() {
  const buildServiceBookUrl = (serviceTitle: string) => {
    if (isExternalBookingUrl(clientConfig.bookingUrl)) {
      return clientConfig.bookingUrl;
    }
    return `${clientConfig.bookingUrl}?service=${encodeURIComponent(serviceTitle)}`;
  };

  return (
    <div className="bg-[#f7fafc]">
      {/* Header */}
      <section className="bg-[linear-gradient(135deg,#061b2c_0%,#0a3a5f_55%,#0d4d7a_100%)] pb-16 pt-[calc(var(--header-h)+3.5rem)] text-white md:pb-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-bold text-white md:text-5xl">
              Our Dental Services
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#dbeafe]">
              Comprehensive dental care tailored to your needs. From routine checkups
              to advanced procedures, we're here to help you achieve and maintain
              optimal oral health.
            </p>
          </div>
        </div>
      </section>

      {/* 9 Numbered Service Cards */}
      <section className="bg-[#f7fafc] py-20 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {DETAILED_SERVICES.map((service) => (
              <article
                key={service.number}
                className="flex h-full flex-col rounded-xl border border-[#dbe7f0] bg-white p-7 shadow-[0_4px_16px_rgba(15,62,85,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-[#1C77B7]/60"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0f3e55] text-sm font-bold text-white tabular-nums">
                    {service.number}
                  </span>
                  <h2 className="font-display text-xl font-bold text-[#0f3e55]">
                    {service.title}
                  </h2>
                </div>

                <p className="mt-4 text-[0.98rem] leading-relaxed text-[#334155]">
                  {service.description}
                </p>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-[#e8f0f6] pt-5">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[#334155]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1C77B7]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <AppLink
                    to={buildServiceBookUrl(service.title)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#1C77B7] px-5 py-2.5 text-sm font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#155a8a]"
                  >
                    <span>Book This Service</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </AppLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-6 md:px-8">
          <div className="rounded-2xl bg-[linear-gradient(135deg,#061b2c_0%,#0a3a5f_55%,#0d4d7a_100%)] px-8 py-12 text-center text-white md:px-14 md:py-16">
            <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
              Ready to Transform Your Smile?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#dbeafe]">
              Schedule your appointment today and experience the difference of quality
              dental care with our expert team and state-of-the-art facilities.
            </p>
            <div className="mt-8">
              <AppLink
                to={clientConfig.bookingUrl}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold uppercase tracking-[0.08em] text-[#1C77B7] transition-all hover:bg-[#f0f9ff]"
              >
                <span>Book Your Appointment Now</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
