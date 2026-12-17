import { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SERVICE_CATEGORIES } from '../data/services';
import { BrandMark } from './BrandMark';
import { usePreview } from './PreviewContext';

const PRIMARY_NAV = [
  { label: 'Service Areas', href: '#service-areas' },
  { label: 'About', href: '#why-rock-town' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#book' },
] as const;

export function Header() {
  const { handlePreparedLink } = usePreview();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [expandedMobileCat, setExpandedMobileCat] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const megaMenuId = useId();
  const mobileDrawerId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openMega = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setMegaOpen(false), 180);
  };

  const closeAll = () => {
    setMegaOpen(false);
    setMobileOpen(false);
  };

  return (
    <header ref={headerRef} className="rt-header-wrap">
      <a href="#main-content" className="rt-skip-link">
        Skip to content
      </a>

      <div
        className={`rt-nav-bar ${scrolled ? 'is-scrolled' : ''}`}
        onMouseLeave={scheduleCloseMega}
      >
        <a
          href="#top"
          aria-label={`${BUSINESS.name} — Home`}
          onClick={closeAll}
          className="inline-flex items-center min-h-[2.75rem] no-underline rounded-full pr-1"
        >
          <BrandMark tone="light" compact />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          <div onMouseEnter={openMega}>
            <button
              type="button"
              className="rt-nav-link"
              aria-expanded={megaOpen}
              aria-controls={megaMenuId}
              aria-haspopup="true"
              onClick={() => setMegaOpen((prev) => !prev)}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  megaOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={2}
              />
            </button>
          </div>

          {PRIMARY_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rt-nav-link"
              onMouseEnter={() => setMegaOpen(false)}
              onClick={() => setMegaOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <span
            className="hidden min-[1160px]:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-dark)] text-xs font-semibold whitespace-nowrap"
            title={BUSINESS.hoursLong}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
            {BUSINESS.hoursShort}
          </span>

          <a
            href={BUSINESS.phoneHref}
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-full text-[var(--color-dark)] text-[var(--text-sm)] font-semibold no-underline whitespace-nowrap hover:bg-[rgba(18,65,21,0.07)] transition-colors"
            aria-label={`Call ${BUSINESS.phone}`}
          >
            <Phone className="w-4 h-4 text-[var(--color-accent-text)] shrink-0" strokeWidth={2} />
            <span>{BUSINESS.phone}</span>
          </a>

          <a
            href="#book"
            onClick={closeAll}
            className="rt-btn rt-btn--sm rt-btn--accent"
          >
            <span className="hidden sm:inline">Book a Visit</span>
            <span className="sm:hidden">Book</span>
          </a>

          <button
            type="button"
            className="lg:hidden w-11 h-11 rounded-full bg-[rgba(18,65,21,0.08)] hover:bg-[rgba(18,65,21,0.14)] text-[var(--color-dark)] grid place-items-center cursor-pointer transition-colors shrink-0 border-0"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls={mobileDrawerId}
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setMegaOpen(false);
            }}
          >
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={2} /> : <Menu className="w-5 h-5" strokeWidth={2} />}
          </button>
        </div>
      </div>

      {/* Desktop 8-Category / 38-Service Mega-Menu */}
      {megaOpen && (
        <div
          id={megaMenuId}
          role="region"
          aria-label="All 8 service categories and 38 home services"
          className="hidden lg:block rt-mega-menu"
          onMouseEnter={openMega}
          onMouseLeave={scheduleCloseMega}
        >
          <div className="px-6 py-4 bg-[var(--color-tint)] border-b border-[var(--color-line)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="rt-eyebrow rt-eyebrow--tint">38 Home Services</span>
              <span className="text-sm text-[var(--color-muted)]">
                One call for repairs and improvements inside, outside and all around your home.
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-dark)]">
                <Clock className="w-3.5 h-3.5 text-[var(--color-accent-text-tint)]" strokeWidth={2} />
                {BUSINESS.hoursShort}
              </span>
              <a
                href="#services-directory"
                onClick={closeAll}
                className="rt-inline-link text-xs"
              >
                A–Z Directory
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </a>
            </div>
          </div>

          <div className="p-6 grid grid-cols-4 gap-x-6 gap-y-5 max-h-[calc(100dvh-13rem)] overflow-y-auto">
            {SERVICE_CATEGORIES.map((category) => (
              <div key={category.id} className="min-w-0 flex flex-col">
                <a
                  href={category.url}
                  onClick={(e) => {
                    handlePreparedLink(e, category.url, category.name);
                    closeAll();
                  }}
                  className="group flex items-baseline gap-1.5 pb-2 mb-2 border-b border-[var(--color-line-strong)] text-[var(--color-dark)] no-underline"
                >
                  <span className="text-[0.7rem] font-semibold text-[var(--color-accent-text)] tabular-nums shrink-0">
                    {category.code}
                  </span>
                  <span
                    className="text-[0.9rem] leading-tight tracking-[-0.015em] group-hover:text-[var(--color-accent-text)] transition-colors"
                    style={{ fontWeight: 680 }}
                  >
                    {category.name}
                  </span>
                </a>
                <ul className="m-0 p-0 list-none space-y-1">
                  {category.services.map((service) => (
                    <li key={service.slug}>
                      <a
                        href={service.href}
                        onClick={(e) => {
                          handlePreparedLink(e, service.href, service.name);
                          closeAll();
                        }}
                        className="block py-0.5 text-[0.83rem] leading-snug text-[var(--color-muted)] hover:text-[var(--color-dark)] hover:translate-x-0.5 transition-all no-underline"
                      >
                        {service.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="px-6 py-3.5 bg-[var(--color-white)] border-t border-[var(--color-line)] flex items-center justify-between gap-4">
            <p className="text-xs text-[var(--color-muted)]">
              Serving all of Central Arkansas · {BUSINESS.licenseLabel}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="text-sm font-semibold text-[var(--color-dark)] no-underline hover:underline"
              >
                Call {BUSINESS.phone}
              </a>
              <a href="#book" onClick={closeAll} className="rt-btn rt-btn--sm rt-btn--dark">
                Book a Visit
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Mobile / Tablet Dark Floating Drawer (Fronda .fronda-nav-panel) */}
      {mobileOpen && (
        <div
          id={mobileDrawerId}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="lg:hidden rt-mobile-panel rt-on-dark"
        >
          <div aria-hidden="true" className="rt-stripes" />
          <div className="rt-mobile-panel-scroll">
            <div className="flex items-center justify-between px-2 pb-2.5 mb-1 border-b border-[var(--color-line-on-dark)]">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent-on-dark)]">
                <Clock className="w-3.5 h-3.5" strokeWidth={2} />
                {BUSINESS.hoursShort} · {BUSINESS.hoursCompact}
              </span>
              <span className="text-xs text-[var(--color-muted-on-dark)]">Central AR</span>
            </div>

            <nav aria-label="Mobile links">
              <div>
                <button
                  type="button"
                  className="rt-mobile-panel-link"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                >
                  <span>Services (38)</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[var(--color-accent-on-dark)] transition-transform duration-300 ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={2}
                  />
                </button>

                {mobileServicesOpen && (
                  <div className="py-2 pl-2 pr-1 space-y-1 border-b border-[var(--color-line-on-dark)]">
                    <a
                      href="#services"
                      onClick={closeAll}
                      className="inline-flex items-center gap-1.5 px-2 py-1.5 text-xs font-semibold text-[var(--color-accent-on-dark)] no-underline"
                    >
                      Browse all categories
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                    </a>
                    {SERVICE_CATEGORIES.map((category) => {
                      const isExpanded = expandedMobileCat === category.id;
                      return (
                        <div key={category.id} className="rounded-xl bg-white/[0.04] overflow-hidden">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedMobileCat(isExpanded ? null : category.id)
                            }
                            aria-expanded={isExpanded}
                            className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-medium text-[var(--color-light)] bg-transparent border-0 cursor-pointer"
                          >
                            <span className="leading-snug">
                              <span className="text-[var(--color-accent-on-dark)] text-xs mr-1.5">
                                {category.code}
                              </span>
                              {category.name}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 shrink-0 text-[var(--color-muted-on-dark)] transition-transform ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                              strokeWidth={2}
                            />
                          </button>
                          {isExpanded && (
                            <ul className="m-0 px-3 pb-2.5 pt-0.5 list-none space-y-1 border-t border-white/[0.08]">
                              {category.services.map((service) => (
                                <li key={service.slug}>
                                  <a
                                    href={service.href}
                                    onClick={(e) => {
                                      handlePreparedLink(e, service.href, service.name);
                                      closeAll();
                                    }}
                                    className="block py-1 text-xs text-[var(--color-muted-on-dark)] hover:text-white no-underline"
                                  >
                                    {service.name}
                                  </a>
                                </li>
                              ))}
                              <li className="pt-1">
                                <a
                                  href={category.url}
                                  onClick={(e) => {
                                    handlePreparedLink(e, category.url, category.name);
                                    closeAll();
                                  }}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-on-dark)] no-underline"
                                >
                                  {category.cta}
                                  <ArrowRight className="w-3 h-3" strokeWidth={2} />
                                </a>
                              </li>
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {PRIMARY_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeAll}
                  className="rt-mobile-panel-link"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="pt-4 grid gap-2.5">
              <a
                href={BUSINESS.phoneHref}
                className="rt-btn rt-btn--outline-dark w-full"
              >
                <Phone className="w-4 h-4 text-[var(--color-accent-on-dark)]" strokeWidth={2} />
                Call {BUSINESS.phone}
              </a>
              <a
                href="#book"
                onClick={closeAll}
                className="rt-btn rt-btn--accent w-full"
              >
                Book a Visit
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
