import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  FileText,
  PhoneCall,
} from 'lucide-react';
import { WHY_BENEFITS } from '../data/business';
import { useInViewReveal, useScrollInkFill } from '../hooks/useMotion';
import { usePreview } from './PreviewContext';

const BENEFIT_ICONS = {
  phoneCall: PhoneCall,
  calendar: CalendarCheck,
  fileText: FileText,
  checkCircle: CheckCircle2,
} as const;

export function WhyOneCompanySection() {
  const { handlePreparedLink } = usePreview();
  const inkRef = useScrollInkFill<HTMLSpanElement>();
  const { ref: benefitsRef, visible: benefitsVisible } = useInViewReveal<HTMLUListElement>(0.15);

  return (
    <section
      id="why-rock-town"
      aria-labelledby="why-title"
      className="rt-section"
    >
      <div className="rt-container">
        {/* Fronda Asymmetric Intro Grid with Scroll-Scrubbed Ink-Fill Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,19.5rem)] gap-10 lg:gap-16 xl:gap-20 items-start">
          <div className="min-w-0">
            <span className="rt-eyebrow mb-3.5">Why Rock Town?</span>
            <h2 id="why-title" className="rt-h2 rt-h2--wide">
              One Call. One Company. A Simpler Way to Care for Your Home.
            </h2>

            <p
              className="mt-7 sm:mt-9 max-w-[30em] tracking-[-0.03em] leading-[1.2] text-balance"
              style={{ fontSize: 'var(--text-statement)', fontWeight: 600 }}
            >
              <span ref={inkRef} className="rt-ink-fill">
                Your home has many moving parts, but taking care of them shouldn&apos;t mean
                juggling a long list of contractors. Rock Town Home Services brings repairs and
                improvements together through one local company.
              </span>
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl text-[var(--color-muted)] text-[1.02rem] leading-[1.6]">
              <p>
                Whether you&apos;re dealing with a broken air conditioner, planning new flooring or
                taking care of several repairs at once, you have one point of contact to help
                coordinate the work. That means less time making calls, managing schedules and
                keeping track of different contractors.
              </p>
              <p>
                From the first conversation to the finished job, we&apos;re here to make caring for
                your Central Arkansas home simpler.
              </p>
            </div>
          </div>

          {/* Fronda Signature Tilted 4:5 Craft Portrait */}
          <figure className="m-0 w-full max-w-[20rem] lg:max-w-none rounded-[var(--radius-md)] overflow-hidden bg-[var(--color-tint)] lg:mt-8 lg:rotate-[2deg] transition-transform duration-500 ease-out hover:rotate-0 shadow-[var(--shadow-sm)]">
            <img
              src="https://images.pexels.com/photos/5974048/pexels-photo-5974048.jpeg?auto=compress&cs=tinysrgb&w=1000"
              alt="Cordless drill, wooden hammer, and hand tools arranged neatly on a warm solid wood workbench"
              loading="lazy"
              className="w-full h-auto aspect-[4/5] object-cover block"
            />
          </figure>
        </div>

        {/* Fronda 4-Column Hairline Promise Grid */}
        <ul
          ref={benefitsRef}
          role="list"
          className="m-0 mt-14 sm:mt-16 lg:mt-20 p-0 list-none grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8"
        >
          {WHY_BENEFITS.map((benefit, index) => {
            const Icon = BENEFIT_ICONS[benefit.icon];
            return (
              <li
                key={benefit.id}
                className={`pt-6 border-t border-[var(--color-line-strong)] flex flex-col gap-2.5 rt-reveal ${
                  benefitsVisible ? 'is-visible' : ''
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <span
                  aria-hidden="true"
                  className="w-11 h-11 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-dark)] grid place-items-center mb-1.5 shrink-0"
                >
                  <Icon className="w-5 h-5" strokeWidth={1.8} />
                </span>
                <h3
                  className="text-[1.2rem] leading-[1.18] tracking-[-0.02em] text-[var(--color-dark)]"
                  style={{ fontWeight: 690 }}
                >
                  {benefit.title}
                </h3>
                <p className="text-[0.95rem] leading-[1.55] text-[var(--color-muted)]">
                  {benefit.description}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 sm:mt-12">
          <a
            href="/about/"
            onClick={(e) => handlePreparedLink(e, '/about/', 'About Rock Town Home Services')}
            className="rt-btn rt-btn--dark"
          >
            More About Rock Town
            <ArrowRight className="w-4 h-4 text-[var(--color-accent-on-dark)]" strokeWidth={2} />
          </a>
        </div>
      </div>
    </section>
  );
}
