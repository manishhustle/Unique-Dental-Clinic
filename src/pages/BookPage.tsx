import { useState, useEffect, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, Calendar, Clock, ShieldCheck } from 'lucide-react';
import { clientConfig, getWhatsAppHref } from '../clientConfig';
import { useRouter } from '../lib/router';
import { DETAILED_SERVICES } from '../data/siteContent';

const TIME_SLOTS = [
  '08:00 AM',
  '09:30 AM',
  '11:00 AM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
];

function getTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function BookPage() {
  const { search } = useRouter();
  const [service, setService] = useState(DETAILED_SERVICES[0].title);
  const [date, setDate] = useState(getTodayIso());
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const requested = params.get('service');
    if (requested) {
      const matched = DETAILED_SERVICES.find(
        (item) => item.title.toLowerCase() === requested.toLowerCase(),
      );
      if (matched) setService(matched.title);
    }
  }, [search]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !date) {
      setError('Please enter your name, phone number, and preferred date.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address or leave email blank.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappConfirmation = getWhatsAppHref(
    `Hello ${clientConfig.clinicFullName}, I would like to confirm an appointment:\n• Service: ${service}\n• Date: ${date} at ${timeSlot}\n• Name: ${fullName}\n• Phone: ${phone}${email ? `\n• Email: ${email}` : ''}${notes ? `\n• Notes: ${notes}` : ''}`,
  );

  return (
    <div className="bg-[#f7fafc]">
      {/* Header */}
      <section className="bg-[linear-gradient(135deg,#061b2c_0%,#0a3a5f_55%,#0d4d7a_100%)] pb-16 pt-[calc(var(--header-h)+3.5rem)] text-white md:pb-20">
        <div className="mx-auto max-w-[1280px] px-6 md:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-bold text-white md:text-5xl">
              Book an Appointment
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#dbeafe]">
              Choose your preferred dental service, date, and time at{' '}
              {clientConfig.clinicFullName}. Our care team confirms every request
              promptly.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f7fafc] py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6 md:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Form Card */}
            <div className="rounded-2xl border border-[#dbe7f0] bg-white p-7 shadow-[0_4px_18px_rgba(15,62,85,0.06)] md:p-10 lg:col-span-8">
              {submitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf4fb] text-[#1C77B7]">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-bold text-[#0f3e55]">
                    Appointment Request Ready
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#334155]">
                    Thank you, {fullName}. We received your request for{' '}
                    <strong className="text-[#0f3e55]">{service}</strong> on{' '}
                    <strong className="text-[#0f3e55] tabular-nums">{date}</strong> at{' '}
                    <strong className="text-[#0f3e55] tabular-nums">{timeSlot}</strong>.
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <a
                      href={whatsappConfirmation}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#1C77B7] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#155a8a]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Confirm Instantly on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFullName('');
                        setPhone('');
                        setEmail('');
                        setNotes('');
                      }}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#dbe7f0] bg-white px-6 py-3 text-sm font-semibold text-[#0f3e55] hover:bg-[#f2f8fd]"
                    >
                      Book Another Visit
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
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
                      htmlFor="book-service"
                      className="mb-1.5 block text-sm font-semibold text-[#0f3e55]"
                    >
                      Select Service *
                    </label>
                    <select
                      id="book-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="h-12 w-full rounded-xl border border-[#dbe7f0] bg-[#f7fafc] px-4 text-sm text-[#1e293b] focus:border-[#1C77B7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1C77B7]/20"
                    >
                      {DETAILED_SERVICES.map((item) => (
                        <option key={item.number} value={item.title}>
                          {item.number}. {item.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="book-date"
                        className="mb-1.5 block text-sm font-semibold text-[#0f3e55]"
                      >
                        Preferred Date *
                      </label>
                      <input
                        id="book-date"
                        type="date"
                        required
                        value={date}
                        min={getTodayIso()}
                        onChange={(e) => setDate(e.target.value)}
                        className="h-12 w-full rounded-xl border border-[#dbe7f0] bg-[#f7fafc] px-4 text-sm text-[#1e293b] tabular-nums focus:border-[#1C77B7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1C77B7]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="book-time"
                        className="mb-1.5 block text-sm font-semibold text-[#0f3e55]"
                      >
                        Preferred Time *
                      </label>
                      <select
                        id="book-time"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="h-12 w-full rounded-xl border border-[#dbe7f0] bg-[#f7fafc] px-4 text-sm text-[#1e293b] tabular-nums focus:border-[#1C77B7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1C77B7]/20"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="book-name"
                        className="mb-1.5 block text-sm font-semibold text-[#0f3e55]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="book-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="h-12 w-full rounded-xl border border-[#dbe7f0] bg-[#f7fafc] px-4 text-sm text-[#1e293b] focus:border-[#1C77B7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1C77B7]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="book-phone"
                        className="mb-1.5 block text-sm font-semibold text-[#0f3e55]"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="book-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={clientConfig.phoneDisplay}
                        className="h-12 w-full rounded-xl border border-[#dbe7f0] bg-[#f7fafc] px-4 text-sm text-[#1e293b] tabular-nums focus:border-[#1C77B7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1C77B7]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="book-email"
                      className="mb-1.5 block text-sm font-semibold text-[#0f3e55]"
                    >
                      Email Address
                    </label>
                    <input
                      id="book-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com (optional)"
                      className="h-12 w-full rounded-xl border border-[#dbe7f0] bg-[#f7fafc] px-4 text-sm text-[#1e293b] focus:border-[#1C77B7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1C77B7]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="book-notes"
                      className="mb-1.5 block text-sm font-semibold text-[#0f3e55]"
                    >
                      Additional Notes or Insurance Info
                    </label>
                    <textarea
                      id="book-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share any symptoms, insurance provider (e.g., EDEN CARE, RSSB), or questions."
                      className="w-full resize-y rounded-xl border border-[#dbe7f0] bg-[#f7fafc] px-4 py-3 text-sm text-[#1e293b] focus:border-[#1C77B7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1C77B7]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] w-full items-center justify-center rounded-full bg-[#1C77B7] px-8 py-3.5 text-sm font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#155a8a] sm:w-auto"
                  >
                    Request Appointment
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar Info */}
            <aside className="space-y-5 lg:col-span-4">
              <div className="rounded-xl border border-[#dbe7f0] bg-white p-6 shadow-[0_2px_10px_rgba(15,62,85,0.05)]">
                <h2 className="font-display text-lg font-bold text-[#0f3e55]">
                  Clinic Hours
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[#334155]">
                  <li className="flex items-start gap-2.5">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1C77B7]"
                      aria-hidden="true"
                    />
                    <span>{clientConfig.hoursSummary.weekdays}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Calendar
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1C77B7]"
                      aria-hidden="true"
                    />
                    <span>{clientConfig.hoursSummary.weekends}</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-[#dbe7f0] bg-white p-6 shadow-[0_2px_10px_rgba(15,62,85,0.05)]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf4fb] text-[#1C77B7]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-lg font-bold text-[#0f3e55]">
                  Insurance Accepted
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                  We partner with{' '}
                  {clientConfig.insurancePartners.map((p) => p.name).join(' and ')} to
                  make your care affordable and transparent.
                </p>
              </div>

              <div className="rounded-xl bg-[linear-gradient(135deg,#061b2c_0%,#0a3a5f_55%,#0d4d7a_100%)] p-6 text-white">
                <h2 className="font-display text-lg font-bold text-white">
                  Need Urgent Care?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#dbeafe]">
                  Call us directly or send an instant WhatsApp message for same-day
                  emergency assistance.
                </p>
                <a
                  href={`tel:${clientConfig.phoneInternational.replace(/\s+/g, '')}`}
                  className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-bold text-[#1C77B7] transition-colors hover:bg-[#f0f9ff] tabular-nums"
                >
                  {clientConfig.phoneDisplay}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
