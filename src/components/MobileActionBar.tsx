import { CalendarCheck, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';

export function MobileActionBar() {
  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="rt-mobile-bar"
    >
      <a href={BUSINESS.phoneHref} className="rt-btn rt-btn--sm rt-btn--dark w-full">
        <Phone className="w-4 h-4 text-[var(--color-accent-on-dark)]" strokeWidth={2} />
        Call Now
      </a>
      <a href="#book" className="rt-btn rt-btn--sm rt-btn--accent w-full">
        <CalendarCheck className="w-4 h-4" strokeWidth={2} />
        Book Online
      </a>
    </div>
  );
}
