import {
  ArrowRight,
  ArrowUpRight,
  Droplets,
  Home,
  Phone,
  Thermometer,
  Trees,
  Warehouse,
  Zap,
} from 'lucide-react';
import { BUSINESS, EMERGENCY_CATEGORIES } from '../data/business';
import { useInViewReveal } from '../hooks/useMotion';
import { usePreview } from './PreviewContext';

const EMERGENCY_ICONS = {
  thermometer: Thermometer,
  droplets: Droplets,
  zap: Zap,
  home: Home,
  trees: Trees,
  door: Warehouse,
} as const;

export function EmergencySection() {
  const { handlePreparedLink } = usePreview();
  const { ref, visible } = useInViewReveal<HTMLDivElement>(0.12);

  return (
    <section
      id="emergency"
      aria-labelledby="emergency-title"
      className="rt-section-band bg-[var(--color-dark)] text-[var(--color-light)] overflow-hidden isolate rt-on-dark"
    >
      <div aria-hidden="true" className="rt-radial-wash" />
      <div aria-hidden="true" className="rt-stripes" />

      <div ref={ref} className="rt-container relative z-[1]">
        <div className="rt-section-head mb-12 lg:mb-14">
          <div className="rt-section-head-main">
            <div className="rt-status-pill">
              <span className="rt-status-dot" aria-hidden="true">
                <span className="rt-status-dot-ring" />
                <span className="rt-status-dot-core" />
              </span>
              <span>Available 24/7/365</span>
            </div>

            <h2
              id="emergency-title"
              className="rt-h2 rt-h2--wide text-[var(--color-light)] mt-1"
            >
              AC Out? Pipe Burst? Tree on the Roof?
            </h2>
          </div>

          <p className="rt-lede rt-lede--dark">
            Home emergencies don&apos;t always happen during regular business hours. Rock Town Home
            Services is available around the clock, every day of the year. Call us when something
            urgent needs attention at your Central Arkansas home.
          </p>
        </div>

        {/* 6 Emergency Service Category Cards */}
        <ul
          role="list"
          className="m-0 p-0 list-none grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {EMERGENCY_CATEGORIES.map((item, idx) => {
            const Icon = EMERGENCY_ICONS[item.icon];
            return (
              <li
                key={item.id}
                className={`rt-reveal ${visible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                <a
                  href={item.href}
                  onClick={(e) =>
                    handlePreparedLink(e, item.href, `${item.name} — Emergency Service`)
                  }
                  className="group flex items-center justify-between gap-4 p-5 rounded-[var(--radius-md)] bg-[rgba(253,249,241,0.06)] border border-[var(--color-line-on-dark)] hover:border-[var(--color-accent-on-dark)] hover:bg-[rgba(253,249,241,0.1)] transition-all duration-300 no-underline text-[var(--color-light)]"
                >
                  <span className="flex items-center gap-4 min-w-0">
                    <span
                      aria-hidden="true"
                      className="w-11 h-11 rounded-full bg-[var(--color-pine-soft)] text-[var(--color-accent-on-dark)] grid place-items-center shrink-0 transition-colors duration-300 group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-accent-ink)]"
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.8} />
                    </span>
                    <span
                      className="text-[1.05rem] sm:text-[1.1rem] leading-tight tracking-[-0.02em]"
                      style={{ fontWeight: 620 }}
                    >
                      {item.name}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[var(--color-muted-on-dark)] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-accent-on-dark)]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* CTAs & Supporting Text */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-[var(--color-line-on-dark)] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <a href={BUSINESS.phoneHref} className="rt-btn rt-btn--lg rt-btn--accent">
              <Phone className="w-[1.05rem] h-[1.05rem]" strokeWidth={2.1} />
              Call Now: {BUSINESS.phone}
            </a>
            <a
              href="/emergency-services/"
              onClick={(e) =>
                handlePreparedLink(e, '/emergency-services/', 'Emergency Services')
              }
              className="rt-btn rt-btn--lg rt-btn--outline-dark"
            >
              Emergency Services
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </a>
          </div>

          <p className="text-sm sm:text-base font-medium text-[var(--color-accent-on-dark)]">
            24 hours a day. 7 days a week. 365 days a year.
          </p>
        </div>
      </div>
    </section>
  );
}
