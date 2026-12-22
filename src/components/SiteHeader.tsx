import { useState, useEffect, useRef } from 'react';
import { clientConfig } from '../clientConfig';
import { AppLink, useRouter } from '../lib/router';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services' },
  { label: 'Dental Health Blog', to: '/blogs' },
  { label: 'Contact Us', to: '/contact' },
];

const SCROLL_STICKY_THRESHOLD = 100;
const SCROLL_HIDE_THRESHOLD = 200;
const SCROLL_DELTA = 8;

export function SiteHeader() {
  const { pathname } = useRouter();
  const [isSticky, setIsSticky] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = Math.max(window.scrollY, 0);
        const delta = y - lastScrollY.current;

        setIsSticky(y > SCROLL_STICKY_THRESHOLD);

        if (y < SCROLL_HIDE_THRESHOLD) {
          setIsHidden(false);
        } else if (delta > SCROLL_DELTA) {
          setIsHidden(true);
        } else if (delta < -SCROLL_DELTA) {
          setIsHidden(false);
        }

        lastScrollY.current = y;
        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsHidden(false);
    setMenuOpen(false);
    lastScrollY.current = 0;
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sa-header ${isSticky ? 'is-scrolled' : 'is-top'} ${
          isHidden && !menuOpen ? 'is-hidden' : ''
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-5 md:px-8">
          {/* Left Logo showing {clinicName} in bold clean sans-serif */}
          <AppLink
            to="/"
            ariaLabel={`${clientConfig.clinicFullName} Home`}
            className="z-[1001] shrink-0 whitespace-nowrap font-sans text-lg font-extrabold tracking-[0.05em] text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ac7f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a3a5f] sm:text-xl xl:text-2xl"
          >
            {clientConfig.clinicName}
          </AppLink>

          {/* Desktop Navigation matching smileavenue.rw exact uppercase style */}
          <nav aria-label="Primary" className="hidden lg:flex items-center">
            <ul className="flex items-center gap-5 xl:gap-8">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.to;
                return (
                  <li key={item.to}>
                    <AppLink
                      to={item.to}
                      ariaCurrent={isActive ? 'page' : undefined}
                      className={`whitespace-nowrap border-b-2 pb-1 text-[13px] font-medium uppercase tracking-[0.05em] text-white transition-all duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ac7f7] lg:text-sm ${
                        isActive ? 'border-[#5ab8f0]' : 'border-transparent'
                      }`}
                    >
                      {item.label}
                    </AppLink>
                  </li>
                );
              })}

              <li>
                <AppLink
                  to={clientConfig.bookingUrl}
                  className="inline-flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-full bg-[#1C77B7] px-5 py-2 text-[13px] font-bold uppercase tracking-[0.04em] text-white shadow-[0_4px_10px_rgba(21,90,138,0.35)] transition-all duration-200 hover:scale-[1.04] hover:bg-[#155a8a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ac7f7] lg:px-6 lg:text-sm"
                >
                  Book an Appointment
                </AppLink>
              </li>
            </ul>
          </nav>

          {/* Mobile Hamburger Button (exact 3-bar to X animation) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="sa-side-menu"
            aria-label={menuOpen ? 'Close Menu' : 'Open Menu'}
            className={`sa-menu-toggle z-[1001] inline-flex h-11 w-11 items-center justify-center rounded-lg bg-transparent p-2 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ac7f7] ${
              menuOpen ? 'is-open' : ''
            }`}
          >
            <span className="sa-menu-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      {/* Full-Screen Clipped Side Menu Layer (exact smileavenue.rw sliding drawer) */}
      <div
        className={`fixed inset-0 z-[1001] overflow-hidden ${
          menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        {/* Dark Overlay */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
            menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
          }`}
        />

        {/* Sliding Deep-Blue Gradient Side Menu */}
        <aside
          id="sa-side-menu"
          role="dialog"
          aria-modal={menuOpen}
          aria-label="Mobile Navigation"
          className={`absolute right-0 top-0 z-[2] h-full w-[300px] max-w-[85%] overflow-y-auto overscroll-contain bg-[linear-gradient(160deg,#061b2c_0%,#0a3a5f_55%,#0d4d7a_100%)] p-6 shadow-[-2px_0_12px_rgba(0,0,0,0.2)] transition-transform duration-300 ease-out ${
            menuOpen ? 'visible translate-x-0' : 'invisible translate-x-full'
          }`}
        >
          <div className="mb-8 flex items-center justify-between border-b-2 border-white/20 pb-4">
            <h2 className="font-sans text-[1.3rem] font-bold text-white">Menu</h2>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close Menu"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[1.8rem] leading-none text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ac7f7]"
            >
              ×
            </button>
          </div>

          <nav aria-label="Mobile">
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.to;
                return (
                  <li key={item.to}>
                    <AppLink
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      ariaCurrent={isActive ? 'page' : undefined}
                      className={`block rounded-lg px-4 py-3 text-base text-white transition-colors duration-200 hover:bg-white/10 ${
                        isActive
                          ? 'bg-white/20 font-semibold'
                          : 'font-medium'
                      }`}
                    >
                      {item.label}
                    </AppLink>
                  </li>
                );
              })}
            </ul>

            <AppLink
              to={clientConfig.bookingUrl}
              onClick={() => setMenuOpen(false)}
              className="mt-6 flex min-h-[50px] w-full items-center justify-center rounded-xl bg-white p-4 text-center text-base font-bold uppercase tracking-[0.04em] text-[#1C77B7] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/95 hover:shadow-[0_4px_12px_rgba(28,119,183,0.3)]"
            >
              Book an Appointment
            </AppLink>
          </nav>
        </aside>
      </div>
    </>
  );
}
