import { ArrowRight, Cpu, ShieldCheck, HeartHandshake } from 'lucide-react';
import { clientConfig } from '../clientConfig';
import { AppLink } from '../lib/router';
import { CORE_VALUES, FACILITY_GALLERY, SITE_MEDIA } from '../data/siteContent';

export function AboutPage() {
  return (
    <div className="bg-[#f7fafc]">
      {/* Page Header (clears fixed frosted header) */}
      <section className="bg-[linear-gradient(135deg,#061b2c_0%,#0a3a5f_55%,#0d4d7a_100%)] pb-16 pt-[calc(var(--header-h)+3.5rem)] text-white md:pb-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-bold text-white md:text-5xl">
              About {clientConfig.clinicFullName}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#dbeafe]">
              Where exceptional dental care meets compassionate service and
              cutting-edge technology in {clientConfig.location}.
            </p>
          </div>
        </div>
      </section>

      {/* Clinic Story & Mission/Vision */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold text-[#0f3e55] md:text-4xl">
                Our Story & Purpose
              </h2>
              <p className="mt-5 text-[1rem] leading-[1.75] text-[#334155]">
                At {clientConfig.clinicFullName}, we built a welcoming dental home
                focused on patient dignity, transparent communication, and calm,
                evidence-based treatment. Whether you visit us for preventive
                checkups, orthodontics, or restorative care, we take the time to
                listen and explain every step clearly.
              </p>

              <div className="mt-8 space-y-5">
                <div className="rounded-xl border border-[#dbe7f0] bg-[#f7fafc] p-6">
                  <h3 className="font-display text-xl font-bold text-[#0f3e55]">
                    Mission: Compassion & Innovation
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    Bringing brighter smiles through compassionate care, trust, and
                    innovation. At {clientConfig.clinicName}, your well-being is our
                    purpose, and your smile is our pride.
                  </p>
                </div>

                <div className="rounded-xl border border-[#dbe7f0] bg-[#f7fafc] p-6">
                  <h3 className="font-display text-xl font-bold text-[#0f3e55]">
                    Vision: Welcoming, High-Quality Care
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    To create a welcoming space for inclusive, high-quality dental
                    care. We blend modern dentistry with compassion and clear
                    communication. Our goal is to build lasting trust through every
                    patient experience.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#dbe7f0] bg-[#e2e8f0] shadow-[0_14px_38px_rgba(15,62,85,0.12)]">
                <img
                  src={SITE_MEDIA.missionPatient}
                  alt="Dental professional with patient"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#f7fafc] py-20 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-8">
          <h2 className="text-center font-display text-3xl font-bold text-[#0f3e55] md:text-4xl">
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
                <h3 className="mt-3 font-display text-xl font-bold text-[#0f3e55]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm font-semibold text-[#1C77B7]">
                  {val.subtitle}
                </p>
                <p className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-[#334155]">
                  {val.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Facility & Diagnostic Equipment Highlights */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="grid grid-cols-2 gap-4 lg:col-span-7">
              {FACILITY_GALLERY.slice(0, 4).map((photo) => (
                <div
                  key={photo.id}
                  className="overflow-hidden rounded-xl border border-[#dbe7f0] bg-[#e2e8f0]"
                >
                  <img
                    src={photo.src}
                    alt={photo.label}
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-bold text-[#0f3e55]">
                Facility & Diagnostic Equipment
              </h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-[#334155]">
                Our cutting-edge diagnostic tools ensure accurate assessments and
                personalized treatment plans tailored to your unique dental needs.
              </p>

              <ul className="mt-8 space-y-5">
                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4fb] text-[#1C77B7]">
                    <Cpu className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0f3e55]">
                      Digital X-Rays & Diagnostics
                    </h3>
                    <p className="mt-1 text-sm text-[#334155]">
                      Sharp chairside imaging with lower radiation and instant review.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4fb] text-[#1C77B7]">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0f3e55]">
                      Advanced Sterilization Systems
                    </h3>
                    <p className="mt-1 text-sm text-[#334155]">
                      Hospital-grade autoclave cycles for every instrument tray.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4fb] text-[#1C77B7]">
                    <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0f3e55]">
                      Calm, Comfortable Suites
                    </h3>
                    <p className="mt-1 text-sm text-[#334155]">
                      Ergonomic chairs and soothing spaces designed to ease dental anxiety.
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-9">
                <AppLink
                  to={clientConfig.bookingUrl}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#1C77B7] px-7 py-3 text-sm font-bold uppercase tracking-[0.06em] text-white shadow-[0_4px_12px_rgba(28,119,183,0.28)] transition-all hover:bg-[#155a8a]"
                >
                  <span>Book Your Appointment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
