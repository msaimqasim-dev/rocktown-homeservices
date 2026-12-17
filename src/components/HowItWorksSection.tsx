import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/business';
import { useScrollProcessProgress } from '../hooks/useMotion';

export function HowItWorksSection() {
  const { containerRef, progress, activeIndex } = useScrollProcessProgress(
    PROCESS_STEPS.length
  );

  return (
    <section
      id="how-it-works"
      aria-labelledby="process-title"
      className="rt-section-band bg-[var(--color-white)]"
    >
      <div className="rt-container">
        <div className="rt-section-head">
          <div className="rt-section-head-main">
            <span className="rt-eyebrow">Our Process</span>
            <h2 id="process-title" className="rt-h2">
              From One Call to a Job Well Done
            </h2>
          </div>
          <p className="rt-lede">
            Getting help with your home should be simple. Tell us what needs fixing, and we&apos;ll
            help you take the next step.
          </p>
        </div>

        {/* Fronda 11-column Sticky Photo + Scroll-Linked Process Track */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-[7rem]">
            <figure className="m-0 rounded-[var(--radius-lg)] overflow-hidden bg-[var(--color-tint)] aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/4.6]">
              <img
                src="https://images.pexels.com/photos/8961338/pexels-photo-8961338.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Home service technician holding a tablet while discussing repair recommendations with a homeowner indoors"
                loading="lazy"
                className="w-full h-full object-cover object-[50%_22%] transition-transform duration-700 ease-out"
                style={{ transform: `scale(${1 + progress * 0.04})` }}
              />
            </figure>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <ol
              ref={containerRef}
              role="list"
              className="relative m-0 p-0 list-none flex flex-col gap-10 sm:gap-14"
            >
              {/* Static Background Vertical Rail + Scroll-Driven Gold Progress Rail */}
              <span
                aria-hidden="true"
                className="absolute left-[1.55rem] top-[1.6rem] bottom-[2.2rem] w-[2px] bg-[var(--color-line-strong)]"
              />
              <span
                aria-hidden="true"
                className="absolute left-[1.55rem] top-[1.6rem] bottom-[2.2rem] w-[2px] bg-[var(--color-accent)] origin-top transition-transform duration-150 ease-out"
                style={{ transform: `scaleY(${progress})` }}
              />

              {PROCESS_STEPS.map((step, index) => {
                const isActive = index <= activeIndex;
                return (
                  <li
                    key={step.number}
                    className="relative flex items-start gap-5 sm:gap-7"
                  >
                    <span
                      aria-hidden="true"
                      className={`rt-process-node ${isActive ? 'is-active' : ''}`}
                    >
                      {step.number}
                    </span>
                    <div className="min-w-0 pt-1.5 flex-1">
                      <span className="block text-xs font-semibold uppercase tracking-[0.04em] text-[var(--color-accent-text)] mb-1">
                        Step {step.number}
                      </span>
                      <h3
                        className="text-[var(--color-dark)] leading-[1.12] tracking-[-0.03em]"
                        style={{ fontSize: 'var(--text-lg)', fontWeight: 690 }}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-[var(--color-muted)] text-[1.02rem] leading-[1.58] max-w-[46ch]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-10 sm:mt-12 pl-0 sm:pl-[4.95rem]">
              <a href="#book" className="rt-btn rt-btn--lg rt-btn--accent">
                Book a Visit
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
