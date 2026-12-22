import { useState } from 'react';
import {
  ShieldCheck,
  Smartphone,
  CreditCard,
  Check,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/clinicData';
import type { SiteTranslations } from '../data/translations';

const OPTION_ICONS = {
  insurance: ShieldCheck,
  'mtn-momo': Smartphone,
  'airtel-money': Smartphone,
  card: CreditCard,
} as const;

interface InsuranceSectionProps {
  t: SiteTranslations;
}

export function InsuranceSection({ t }: InsuranceSectionProps) {
  const ins = t.insuranceSection;
  const [selectedId, setSelectedId] = useState<string>(ins.options[0].id);
  const selected =
    ins.options.find((item) => item.id === selectedId) ?? ins.options[0];

  return (
    <section id="insurance" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Explanation */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#0F766E]">{ins.kicker}</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B2545] md:text-4xl">
              {ins.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              {ins.body}
            </p>

            <ul className="mt-8 space-y-3.5 border-t border-[#DBE8E8] pt-7">
              {ins.notes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-3 text-[15px] text-[#334155]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F0FDFA] text-[#0F766E]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Interactive Payment & Coverage Options */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ins.options.map((option) => {
                const Icon =
                  OPTION_ICONS[option.id as keyof typeof OPTION_ICONS] ?? ShieldCheck;
                const isActive = option.id === selected.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedId(option.id)}
                    aria-pressed={isActive}
                    className={`flex h-full flex-col rounded-2xl border p-6 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2 ${
                      isActive
                        ? 'border-[#0D9488] bg-[#F0FDFA]'
                        : 'border-[#DBE8E8] bg-white hover:border-[#0D9488]/50 hover:bg-[#F4F9F9]'
                    }`}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DBE8E8] bg-white text-[#0F766E]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#0B2545]">
                      {option.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {option.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Action Summary Bar */}
            <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-[#DBE8E8] bg-[#F4F9F9] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#0F766E]">
                  {ins.readyLabel} · {selected.name}
                </p>
                <p className="mt-1 text-sm text-[#334155]">{ins.readyDesc}</p>
              </div>
              <a
                href={buildWhatsAppUrl(selected.prefill)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{ins.verifyBtn}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
