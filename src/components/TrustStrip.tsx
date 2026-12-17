import { Clock, Home, MapPin, Phone, ShieldCheck, Wrench } from 'lucide-react';
import { TRUST_POINTS } from '../data/business';
import { useInViewReveal } from '../hooks/useMotion';

const ICON_MAP = {
  clock: Clock,
  shield: ShieldCheck,
  mapPin: MapPin,
  wrench: Wrench,
  phone: Phone,
  home: Home,
} as const;

export function TrustStrip() {
  const { ref, visible } = useInViewReveal<HTMLElement>(0.15);

  return (
    <section
      ref={ref}
      aria-label="Key business highlights"
      className="pt-8 pb-6 sm:pt-10 sm:pb-8 lg:pt-12 lg:pb-10"
    >
      <div className="rt-container">
        <ul
          role="list"
          className="m-0 py-6 px-0 list-none border-y border-[var(--color-line-strong)] grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-x-5 gap-y-5"
        >
          {TRUST_POINTS.map((point, index) => {
            const Icon = ICON_MAP[point.icon];
            return (
              <li
                key={point.id}
                className={`flex items-center gap-3 min-w-0 rt-reveal ${
                  visible ? 'is-visible' : ''
                }`}
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-dark)] grid place-items-center shrink-0"
                >
                  <Icon className="w-[1.15rem] h-[1.15rem]" strokeWidth={1.8} />
                </span>
                <span className="text-[0.86rem] sm:text-[0.9rem] font-semibold leading-[1.25] tracking-[-0.01em] text-[var(--color-dark)]">
                  {point.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
