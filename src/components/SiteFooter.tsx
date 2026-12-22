import { MapPin, Phone, Mail } from 'lucide-react';
import { clientConfig } from '../clientConfig';
import { AppLink } from '../lib/router';

export function SiteFooter() {
  return (
    <footer className="sa-footer relative overflow-hidden bg-[linear-gradient(135deg,#061b2c_0%,#0d3a5f_50%,#104d7a_100%)] text-[#f0f9ff]">
      <div className="mx-auto max-w-[1280px] px-6 py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Column 1: Clinic Contact Details */}
          <div>
            <h3 className="sa-footer-heading inline-block font-sans text-xl font-bold tracking-[0.05em] text-[#f0f9ff]">
              {clientConfig.clinicFullName}
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-[#bfdbfe]">
              <li className="flex items-start gap-3 transition-colors hover:text-[#f0f9ff]">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1C77B7]"
                  aria-hidden="true"
                />
                <span>{clientConfig.location}</span>
              </li>
              <li className="flex items-start gap-3 transition-colors hover:text-[#f0f9ff]">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1C77B7]"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${clientConfig.phoneInternational.replace(/\s+/g, '')}`}
                  className="tabular-nums"
                >
                  {clientConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3 transition-colors hover:text-[#f0f9ff]">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1C77B7]"
                  aria-hidden="true"
                />
                <a href={`mailto:${clientConfig.email}`}>{clientConfig.email}</a>
              </li>
            </ul>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="sa-footer-heading inline-block font-sans text-xl font-bold tracking-[0.05em] text-[#f0f9ff]">
              Quick Links
            </h3>
            <ul className="mt-6 space-y-3 text-sm text-[#bfdbfe]">
              <li>
                <AppLink
                  to="/about"
                  className="inline-block transition-all hover:translate-x-1 hover:text-[#f0f9ff]"
                >
                  About Us
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/services"
                  className="inline-block transition-all hover:translate-x-1 hover:text-[#f0f9ff]"
                >
                  Our Services
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/blogs"
                  className="inline-block transition-all hover:translate-x-1 hover:text-[#f0f9ff]"
                >
                  Blog & News
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/contact"
                  className="inline-block transition-all hover:translate-x-1 hover:text-[#f0f9ff]"
                >
                  Contact Us
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Column 3: Connect With Us */}
          <div>
            <h3 className="sa-footer-heading inline-block font-sans text-xl font-bold tracking-[0.05em] text-[#f0f9ff]">
              Connect With Us
            </h3>
            <p className="mt-6 text-sm leading-relaxed text-[#bfdbfe]">
              Caring for your smile, one patient at a time. Experience dental
              excellence with a personal touch.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/15 pt-7 text-center text-xs text-[#bfdbfe]">
          <p>
            © {clientConfig.copyrightYear} {clientConfig.clinicFullName}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
