import { useState, type FormEvent } from 'react';
import { MessageCircle, ExternalLink, CheckCircle2, MapPin } from 'lucide-react';
import { clientConfig, getWhatsAppHref } from '../clientConfig';

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#f7fafc]">
      {/* Header */}
      <section className="bg-[linear-gradient(135deg,#061b2c_0%,#0a3a5f_55%,#0d4d7a_100%)] pb-16 pt-[calc(var(--header-h)+3.5rem)] text-white md:pb-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-bold text-white md:text-5xl">
              Get in Touch
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#dbeafe]">
              We'd love to hear from you! Please fill out the form below or reach out
              to us through our contact information.
            </p>
          </div>
        </div>
      </section>

      {/* 3 Contact Info Cards */}
      <section className="bg-[#f7fafc] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-6 md:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Card 1: Call Us */}
            <div className="flex h-full flex-col rounded-xl border border-[#dbe7f0] bg-white p-7 shadow-[0_4px_16px_rgba(15,62,85,0.05)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf4fb] text-2xl">
                <span aria-hidden="true">📞</span>
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#0f3e55]">
                Call Us
              </h2>
              <a
                href={`tel:${clientConfig.phoneInternational.replace(/\s+/g, '')}`}
                className="mt-2 text-lg font-semibold text-[#1C77B7] hover:text-[#0f3e55] tabular-nums"
              >
                {clientConfig.phoneInternational}
              </a>
              <div className="mt-3 space-y-1 text-sm text-[#334155]">
                <p>{clientConfig.hoursSummary.weekdays}</p>
                <p>{clientConfig.hoursSummary.weekends}</p>
              </div>
            </div>

            {/* Card 2: WhatsApp */}
            <a
              href={getWhatsAppHref(
                `Hello ${clientConfig.clinicFullName}, I would like to ask a question.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-xl border border-[#dbe7f0] bg-white p-7 shadow-[0_4px_16px_rgba(15,62,85,0.05)] transition-all hover:border-[#1C77B7]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1C77B7] text-white">
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#0f3e55] group-hover:text-[#1C77B7]">
                WhatsApp
              </h2>
              <p className="mt-2 text-base font-semibold text-[#1C77B7]">
                Chat with us instantly
              </p>
              <p className="mt-2 text-sm text-[#334155]">Quick responses 24/7</p>
            </a>

            {/* Card 3: Email Us */}
            <div className="flex h-full flex-col rounded-xl border border-[#dbe7f0] bg-white p-7 shadow-[0_4px_16px_rgba(15,62,85,0.05)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf4fb] text-2xl">
                <span aria-hidden="true">📧</span>
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#0f3e55]">
                Email Us
              </h2>
              <a
                href={`mailto:${clientConfig.email}`}
                className="mt-2 break-all text-base font-semibold text-[#1C77B7] hover:text-[#0f3e55]"
              >
                {clientConfig.email}
              </a>
              <p className="mt-3 text-sm text-[#334155]">We reply within 24 hours</p>
            </div>
          </div>
        </div>
      </section>

      {/* Location Map + Message Form */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Find Us Map */}
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold text-[#0f3e55]">
                Find Us
              </h2>
              <p className="mt-2 flex items-center gap-2 text-sm text-[#334155]">
                <MapPin className="h-4 w-4 text-[#1C77B7]" aria-hidden="true" />
                <span>{clientConfig.location}</span>
              </p>

              <div className="mt-6 overflow-hidden rounded-2xl border border-[#dbe7f0] bg-[#e2e8f0] shadow-[0_4px_18px_rgba(15,62,85,0.06)]">
                <iframe
                  title={`Map showing ${clientConfig.clinicFullName} at ${clientConfig.location}`}
                  src={clientConfig.mapEmbedUrl}
                  className="h-[380px] w-full border-0 md:h-[420px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="flex items-center justify-between border-t border-[#dbe7f0] bg-white px-5 py-3.5 text-sm">
                  <span className="font-medium text-[#0f3e55]">
                    {clientConfig.location}
                  </span>
                  <a
                    href={clientConfig.mapExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#1C77B7] hover:text-[#0f3e55]"
                  >
                    <span>Open Map</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Send Us a Message Form */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#dbe7f0] bg-[#f7fafc] p-7 shadow-[0_4px_16px_rgba(15,62,85,0.05)] md:p-10">
                <h2 className="font-display text-3xl font-bold text-[#0f3e55]">
                  Send Us a Message
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                  Have a question or need more information? Please fill out the form
                  below and our team will get back to you as soon as possible.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-xl border border-[#1C77B7]/30 bg-white p-7 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf4fb] text-[#1C77B7]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#0f3e55]">
                      Message Received
                    </h3>
                    <p className="mt-2 text-sm text-[#334155]">
                      Thank you, {form.name}. Our team will respond to {form.email}{' '}
                      within 24 hours.
                    </p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                      <a
                        href={getWhatsAppHref(
                          `Hello ${clientConfig.clinicFullName}, my name is ${form.name}. ${form.message}`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1C77B7] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#155a8a]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Also send on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setForm({ name: '', email: '', phone: '', message: '' });
                        }}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#dbe7f0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0f3e55] hover:bg-[#f2f8fd]"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                    {error && (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                      >
                        {error}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-sm font-semibold text-[#0f3e55]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Jane Doe"
                        className="h-12 w-full rounded-xl border border-[#dbe7f0] bg-white px-4 text-sm text-[#1e293b] focus:border-[#1C77B7] focus:outline-none focus:ring-2 focus:ring-[#1C77B7]/20"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-sm font-semibold text-[#0f3e55]"
                        >
                          Your Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="you@example.com"
                          className="h-12 w-full rounded-xl border border-[#dbe7f0] bg-white px-4 text-sm text-[#1e293b] focus:border-[#1C77B7] focus:outline-none focus:ring-2 focus:ring-[#1C77B7]/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-1.5 block text-sm font-semibold text-[#0f3e55]"
                        >
                          Your Phone
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, phone: e.target.value }))
                          }
                          placeholder={clientConfig.phoneDisplay}
                          className="h-12 w-full rounded-xl border border-[#dbe7f0] bg-white px-4 text-sm text-[#1e293b] tabular-nums focus:border-[#1C77B7] focus:outline-none focus:ring-2 focus:ring-[#1C77B7]/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-sm font-semibold text-[#0f3e55]"
                      >
                        Your Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={form.message}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder="How can we help you today?"
                        className="w-full resize-y rounded-xl border border-[#dbe7f0] bg-white px-4 py-3 text-sm text-[#1e293b] focus:border-[#1C77B7] focus:outline-none focus:ring-2 focus:ring-[#1C77B7]/20"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#1C77B7] px-8 py-3 text-sm font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#155a8a] sm:w-auto"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
