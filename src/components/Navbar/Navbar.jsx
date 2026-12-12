import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X, Search } from 'lucide-react';
import { NAV_MENUS } from '../../data/navigation';

export default function Navbar() {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState('resources');
  const navRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenMenuId(null);
      }
    }
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setOpenMenuId(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const toggleDesktopMenu = (id) => {
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  return (
    <header id="top" className="sticky top-0 z-40" ref={navRef}>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-[60] focus:rounded-full focus:bg-[#960D32] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <nav
        className="border-b border-[#E8CED4]/70 bg-white/95 shadow-[0_1px_8px_rgba(43,10,20,0.05)] backdrop-blur-sm"
        aria-label="Main navigation"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Brand Logo */}
            <div className="flex items-center gap-4">
              <a
                href="https://meeticulous.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Meeticulous — home"
                className="flex shrink-0 items-center rounded py-1 pr-2 transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2"
              >
                <img
                  src="/brand/mt-wordmark-full-color.svg"
                  alt="Meeticulous"
                  className="block h-[24px] w-auto"
                />
              </a>

              {/* Desktop Dropdown Navigation */}
              <div className="hidden items-center gap-1 md:flex">
                {NAV_MENUS.map((menu) => {
                  const isOpen = openMenuId === menu.id;
                  return (
                    <div key={menu.id} className="relative">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-haspopup="menu"
                        onClick={() => toggleDesktopMenu(menu.id)}
                        className={`flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] ${
                          isOpen || menu.id === 'resources'
                            ? 'text-[#960D32] hover:bg-[#FBE3E8]/50'
                            : 'text-[#432A2E] hover:bg-[#FBE3E8]/50 hover:text-[#960D32]'
                        }`}
                      >
                        {menu.label}
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#960D32]' : 'text-[#6B524F]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div
                          role="menu"
                          className="absolute left-0 top-[calc(100%+8px)] z-50 w-max min-w-[420px] rounded-2xl border border-[#F3E1E5] bg-white p-4 shadow-[0_18px_50px_-12px_rgba(43,10,20,0.18)]"
                        >
                          <div className="grid grid-cols-2 gap-4">
                            {menu.groups.map((group) => (
                              <div key={group.title} className="min-w-[180px]">
                                <p className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#6B524F]">
                                  {group.title}
                                </p>
                                <div className="space-y-0.5">
                                  {group.items.map((item) => (
                                    <a
                                      key={item.label}
                                      role="menuitem"
                                      href={item.href}
                                      target={item.isCurrent ? undefined : '_blank'}
                                      rel={item.isCurrent ? undefined : 'noopener noreferrer'}
                                      onClick={() => setOpenMenuId(null)}
                                      className={`block rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors ${
                                        item.isCurrent
                                          ? 'bg-[#FBE3E8] font-semibold text-[#960D32]'
                                          : 'text-[#2B0A14] hover:bg-[#FBF5F3] hover:text-[#960D32]'
                                      }`}
                                    >
                                      {item.label}
                                    </a>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                <a
                  href="https://meeticulous.com/pricing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[40px] items-center rounded-xl px-3.5 text-[13px] font-medium text-[#432A2E] transition-colors hover:bg-[#FBE3E8]/50 hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
                >
                  Pricing
                </a>
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href="https://meeticulous.com/search"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Search Meeticulous"
                className="hidden h-10 w-10 items-center justify-center rounded-full text-[#6B524F] transition-colors hover:bg-[#FBE3E8]/50 hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] sm:inline-flex"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="https://meeticulous.com/become-a-host"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden min-h-[40px] items-center justify-center rounded-full bg-[#960D32] px-5 text-[13px] font-semibold text-white shadow-sm transition-all hover:bg-[#7A0A28] hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2 sm:inline-flex"
              >
                Get Started - Free
              </a>

              {/* Mobile Hamburger */}
              <button
                type="button"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#F3E1E5] bg-[#FBF5F3] text-[#2B0A14] transition-colors hover:border-[#E8CED4] hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] md:hidden"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#F3E1E5] bg-white px-4 pb-6 pt-3 md:hidden">
            <div className="max-h-[calc(100vh-5rem)] space-y-2 overflow-y-auto">
              {NAV_MENUS.map((menu) => {
                const expanded = mobileAccordion === menu.id;
                return (
                  <div key={menu.id} className="rounded-xl border border-[#F3E1E5] bg-[#FBF5F3]/50">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setMobileAccordion(expanded ? null : menu.id)}
                      className="flex min-h-[44px] w-full items-center justify-between px-4 py-2.5 text-left text-sm font-semibold text-[#2B0A14]"
                    >
                      {menu.label}
                      <ChevronDown
                        className={`h-4 w-4 text-[#6B524F] transition-transform ${
                          expanded ? 'rotate-180 text-[#960D32]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {expanded && (
                      <div className="space-y-3 border-t border-[#F3E1E5] px-4 py-3">
                        {menu.groups.map((group) => (
                          <div key={group.title}>
                            <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#6B524F]">
                              {group.title}
                            </p>
                            <ul className="space-y-1">
                              {group.items.map((item) => (
                                <li key={item.label}>
                                  <a
                                    href={item.href}
                                    target={item.isCurrent ? undefined : '_blank'}
                                    rel={item.isCurrent ? undefined : 'noopener noreferrer'}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex min-h-[38px] items-center rounded-lg px-2 text-[13px] ${
                                      item.isCurrent
                                        ? 'bg-[#FBE3E8] font-semibold text-[#960D32]'
                                        : 'text-[#432A2E] hover:text-[#960D32]'
                                    }`}
                                  >
                                    {item.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <a
                href="https://meeticulous.com/pricing"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center rounded-xl border border-[#F3E1E5] px-4 text-sm font-semibold text-[#2B0A14] hover:text-[#960D32]"
              >
                Pricing
              </a>

              <div className="pt-2">
                <a
                  href="https://meeticulous.com/become-a-host"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#960D32] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#7A0A28]"
                >
                  Get Started - Free
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
