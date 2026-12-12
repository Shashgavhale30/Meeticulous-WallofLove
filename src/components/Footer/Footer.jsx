import { useState } from 'react';
import {
  ArrowUpRight,
  ArrowUp,
  ChevronDown,
  Heart,
  Sparkles,
  CalendarDays,
} from 'lucide-react';
import { FOOTER_COLUMNS, MARQUEE_ITEMS } from '../../data/navigation';

function MarqueeDivider({ index }) {
  if (index % 3 === 0) {
    return <Sparkles className="h-4 w-4 text-[#2B0A14]" aria-hidden="true" />;
  }
  if (index % 3 === 1) {
    return <CalendarDays className="h-4 w-4 text-[#2B0A14]" aria-hidden="true" />;
  }
  return <Heart className="h-4 w-4 fill-[#7A0A28] text-[#7A0A28]" aria-hidden="true" />;
}

export default function Footer() {
  const [openSection, setOpenSection] = useState(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-[#7A0A28] px-5 pb-6 pt-7 text-white sm:px-8 sm:pt-9 lg:pt-10">
      {/* Subtle background grid consistent with Meeticulous footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cpath d='M40 0V40H0' fill='none' stroke='%23FFFFFF' stroke-opacity='0.05' stroke-width='1'/%3E%3C/svg%3E\")",
          backgroundSize: '40px 40px',
          backgroundPosition: 'center top',
        }}
      />

      {/* Top Maroon Banner CTA */}
      <a
        href="https://meeticulous.com/become-a-host"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative z-[1] -mx-5 -mt-7 block bg-[#960D32] px-5 text-[#FBF5F3] transition-colors hover:bg-[#850B2C] sm:-mx-8 sm:-mt-9 sm:px-8 lg:-mt-10"
      >
        <span className="mx-auto flex max-w-6xl items-center justify-center gap-4 py-8 sm:gap-6 sm:py-11 lg:gap-9 lg:py-14">
          <span className="font-display text-[clamp(2rem,6.5vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            Get started for free
          </span>
          <span
            aria-hidden="true"
            className="flex h-[clamp(2.75rem,6vw,5.5rem)] w-[clamp(2.75rem,6vw,5.5rem)] shrink-0 items-center justify-center rounded-full border-[3px] border-current transition-all duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-[#960D32] lg:border-[5px]"
          >
            <ArrowUpRight className="h-1/2 w-1/2" aria-hidden="true" />
          </span>
        </span>
      </a>

      {/* Signature Tilted Pink Feature Strip */}
      <div className="relative z-[2] -mx-5 mb-10 sm:-mx-8 sm:mb-12">
        <div
          className="ft-marquee -mt-3 overflow-hidden bg-[#FF9FB0] py-2.5"
          style={{
            width: 'calc(100% + 120px)',
            marginLeft: '-60px',
            transform: 'rotate(-1.2deg)',
          }}
        >
          <div className="ft-marquee-track">
            {[0, 1].map((dup) => (
              <ul key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
                {MARQUEE_ITEMS.map((item, idx) => (
                  <li
                    key={`${dup}-${item}`}
                    className="flex shrink-0 items-center gap-4 pr-4 text-[#2B0A14] sm:gap-5 sm:pr-5"
                  >
                    <span className="whitespace-nowrap font-display text-sm font-extrabold tracking-tight sm:text-base lg:text-lg">
                      {item}
                    </span>
                    <MarqueeDivider index={idx} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="relative z-[1] mx-auto max-w-6xl">
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
          {/* Brand Column & Social Links */}
          <div className="pb-2 sm:pb-0">
            <a
              href="https://meeticulous.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Meeticulous home"
              className="inline-block"
            >
              <img
                src="/brand/mt-wordmark-inverse.svg"
                alt="Meeticulous"
                className="h-7 w-auto"
              />
            </a>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/75">
              Appointment booking, automated reminders, and 0% commission UPI payments for hosts,
              professionals, and businesses.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href="https://instagram.com/sndatarkar"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 text-white/70 transition-colors hover:border-[#FF9FB0] hover:text-[#FF9FB0]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://x.com/sndatarkar"
                aria-label="X"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 text-white/70 transition-colors hover:border-white hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/in/sndatarkar"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 text-white/70 transition-colors hover:border-[#4FA3F0] hover:text-[#4FA3F0]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://wa.me/15559708785?text=Namaste%2C%20I%20want%20to%20talk%20about%20Meeticulous"
                aria-label="WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 text-white/70 transition-colors hover:border-[#25D366] hover:text-[#25D366]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.892c0 2.096.549 4.142 1.595 5.945L0 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.582 0 11.940-5.334 11.943-11.893a11.821 11.821 0 00-3.416-8.452z" />
                </svg>
              </a>
              <a
                href="mailto:team@meeticulous.com"
                aria-label="Email team@meeticulous.com"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 text-white/70 transition-colors hover:border-[#FF9FB0] hover:text-[#FF9FB0]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67Zm21-1.94V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v-.02l9.714 5.977a1.5 1.5 0 001.572 0L22.5 6.73Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* 4 Navigation Columns */}
          {FOOTER_COLUMNS.map((col) => {
            const isOpen = openSection === col.title;
            return (
              <nav
                key={col.title}
                aria-label={col.title}
                className="border-t border-white/10 py-2.5 sm:border-0 sm:py-0"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenSection(isOpen ? null : col.title)}
                  className="flex min-h-[36px] w-full items-center justify-between text-left text-sm font-semibold text-white/75 sm:pointer-events-none sm:cursor-default"
                >
                  {col.title}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform sm:hidden ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <ul className={`mt-2.5 space-y-2 ${isOpen ? 'block' : 'hidden sm:block'}`}>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-white/85 transition-colors hover:text-[#FF9FB0]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            );
          })}
        </div>

        {/* Bottom Legal & Back to top */}
        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-5 text-xs text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Meeticulous. All rights reserved.</span>
          <span>Operated and Hand crafted by the humans of Rajmudra Media LLP</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[36px] w-fit items-center gap-1.5 font-medium text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9FB0]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
