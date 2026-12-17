import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SERVICE_CATEGORIES } from '../data/services';

interface QuickFormState {
  name: string;
  phone: string;
  service: string;
  zip: string;
}

const INITIAL_QUICK_FORM: QuickFormState = {
  name: '',
  phone: '',
  service: '',
  zip: '',
};

const CURTAIN_BLADES = Array.from({ length: 8 }, (_, i) => i);

const HERO_HEADLINE_LINES = [
  "Central Arkansas's",
  'One-Call Home Repair',
  'and Improvement',
  'Company',
];

function QuickBookingCard({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState<QuickFormState>(INITIAL_QUICK_FORM);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.service || !form.zip.trim()) {
      setError('Please complete all four fields to request a visit.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className={`rounded-[1.45rem] bg-[var(--color-white)] text-[var(--color-dark)] shadow-[var(--shadow-sm)] border border-[rgba(18,65,21,0.08)] ${
          compact ? 'p-5' : 'p-6'
        }`}
        role="status"
        aria-live="polite"
      >
        <span className="w-11 h-11 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-dark)] grid place-items-center mb-3">
          <CheckCircle2 className="w-6 h-6 text-[var(--color-accent-text)]" strokeWidth={2} />
        </span>
        <h2
          className="text-xl tracking-[-0.03em] leading-tight"
          style={{ fontWeight: 'var(--weight-heading)' }}
        >
          Request Received
        </h2>
        <p className="text-sm text-[var(--color-muted)] mt-2 leading-relaxed">
          Thank you, <strong className="text-[var(--color-dark)]">{form.name}</strong>. Our team
          has your request for{' '}
          <strong className="text-[var(--color-dark)]">{form.service}</strong> in ZIP{' '}
          <strong className="text-[var(--color-dark)]">{form.zip}</strong> and will reach out
          shortly to confirm your visit.
        </p>
        <p className="text-xs text-[var(--color-muted)] mt-2.5 p-2.5 rounded-xl bg-[var(--color-light)] border border-[var(--color-line)]">
          Need immediate help? Call us anytime at{' '}
          <a href={BUSINESS.phoneHref} className="font-semibold text-[var(--color-dark)]">
            {BUSINESS.phone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(INITIAL_QUICK_FORM);
            setSubmitted(false);
          }}
          className="rt-btn rt-btn--sm rt-btn--outline w-full mt-4"
        >
          Start Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={compact ? 'hero-form-heading-desktop' : 'hero-form-heading-mobile'}
      className={`rounded-[1.45rem] bg-[var(--color-white)] text-[var(--color-dark)] shadow-[var(--shadow-sm)] border border-[rgba(18,65,21,0.08)] transition-shadow duration-300 hover:shadow-[var(--shadow-md)] ${
        compact ? 'p-5' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-3.5">
        <div>
          <h2
            id={compact ? 'hero-form-heading-desktop' : 'hero-form-heading-mobile'}
            className="text-[1.2rem] sm:text-[1.3rem] leading-[1.12] tracking-[-0.03em] text-[var(--color-dark)]"
            style={{ fontWeight: 'var(--weight-heading)' }}
          >
            Request a Service Visit
          </h2>
          <p className="text-xs text-[var(--color-muted)] mt-1">
            Tell us what needs fixing — {BUSINESS.hoursCompact}.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
        <div>
          <label
            htmlFor={compact ? 'hero-name-d' : 'hero-name-m'}
            className="rt-label rt-label--compact"
          >
            Your Name
          </label>
          <input
            id={compact ? 'hero-name-d' : 'hero-name-m'}
            type="text"
            autoComplete="name"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rt-input rt-input--compact"
            required
          />
        </div>

        <div>
          <label
            htmlFor={compact ? 'hero-phone-d' : 'hero-phone-m'}
            className="rt-label rt-label--compact"
          >
            Phone Number
          </label>
          <input
            id={compact ? 'hero-phone-d' : 'hero-phone-m'}
            type="tel"
            autoComplete="tel"
            placeholder="501-555-0199"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="rt-input rt-input--compact"
            required
          />
        </div>

        <div>
          <label
            htmlFor={compact ? 'hero-service-d' : 'hero-service-m'}
            className="rt-label rt-label--compact"
          >
            Select a Service
          </label>
          <select
            id={compact ? 'hero-service-d' : 'hero-service-m'}
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="rt-select rt-select--compact"
            required
          >
            <option value="">Choose a service...</option>
            {SERVICE_CATEGORIES.map((category) => (
              <optgroup key={category.id} label={category.name}>
                {category.services.map((service) => (
                  <option key={service.slug} value={service.name}>
                    {service.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={compact ? 'hero-zip-d' : 'hero-zip-m'}
            className="rt-label rt-label--compact"
          >
            ZIP Code
          </label>
          <input
            id={compact ? 'hero-zip-d' : 'hero-zip-m'}
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="72201"
            maxLength={10}
            value={form.zip}
            onChange={(e) => setForm({ ...form, zip: e.target.value })}
            className="rt-input rt-input--compact"
            required
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-[#8b261d] mt-2">
          {error}
        </p>
      )}

      <button type="submit" className="rt-btn rt-btn--dark w-full mt-3.5">
        Request a Visit
        <ArrowRight className="w-4 h-4 text-[var(--color-accent-on-dark)]" strokeWidth={2} />
      </button>
    </form>
  );
}

export function HeroSection() {
  const [showCurtain, setShowCurtain] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowCurtain(false), 1650);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section id="top" aria-labelledby="hero-title" className="rt-hero">
      <div className="rt-hero-frame">
        {/* Background Editorial Photography */}
        <img
          src="https://images.pexels.com/photos/5997993/pexels-photo-5997993.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Well-maintained cream and warm timber residential home with brick walkway, architectural shingle roof, and lush green lawn"
          width={1920}
          height={1280}
          fetchPriority="high"
          loading="eager"
          className="rt-hero-img"
        />

        {/* Multi-layered Dark Forest Green Scrim */}
        <div aria-hidden="true" className="rt-hero-scrim" />

        {/* Fronda 8-Stripe Vertical Curtain Wipe on Initial Load */}
        {showCurtain && (
          <div aria-hidden="true" className="rt-hero-curtain">
            {CURTAIN_BLADES.map((index) => (
              <span
                key={index}
                className="rt-hero-curtain-blade"
                style={{ animationDelay: `${100 + index * 70}ms` }}
              />
            ))}
          </div>
        )}

        {/* Primary Hero Copy (Bottom-Left) */}
        <div className="relative z-[4] w-full max-w-[var(--container-max)] mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 pt-32 sm:pt-36 lg:pt-40 pb-8 sm:pb-11 lg:pb-12 lg:pr-[22.5rem] xl:pr-[26.5rem]">
          <div className="max-w-[44rem]">
            {/* Glass Status Pill Eyebrow */}
            <div
              className="rt-status-pill mb-5 sm:mb-6 rt-hero-fade-in"
              style={{ animationDelay: '520ms' }}
            >
              <span className="rt-status-dot" aria-hidden="true">
                <span className="rt-status-dot-ring" />
                <span className="rt-status-dot-core" />
              </span>
              <span>Your Local Home Services Team</span>
            </div>

            {/* Monumental Masked Line-by-Line H1 */}
            <h1
              id="hero-title"
              className="text-white text-left"
              style={{
                fontSize: 'var(--text-hero)',
                lineHeight: 'var(--leading-display)',
                letterSpacing: 'var(--tracking-display)',
                fontWeight: 'var(--weight-heading)',
                textWrap: 'unset',
              }}
            >
              {HERO_HEADLINE_LINES.map((line, idx) => (
                <span key={line} className="rt-title-line-mask">
                  <span
                    className="rt-title-line-inner"
                    style={{ animationDelay: `${600 + idx * 105}ms` }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            {/* Description */}
            <p
              className="mt-5 sm:mt-6 max-w-[46ch] text-white/90 text-[1.03rem] sm:text-[1.16rem] leading-[1.52] rt-hero-fade-in"
              style={{ animationDelay: '960ms' }}
            >
              Heating and air, plumbing, electrical, roofing, concrete, flooring, painting and more.
              One call, and a Rock Town technician comes to your home.
            </p>

            {/* Primary & Secondary CTAs + Availability */}
            <div
              className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 rt-hero-fade-in"
              style={{ animationDelay: '1080ms' }}
            >
              <a href={BUSINESS.phoneHref} className="rt-btn rt-btn--lg rt-btn--accent">
                <Phone className="w-[1.05rem] h-[1.05rem]" strokeWidth={2.1} />
                Call {BUSINESS.phone}
              </a>
              <a href="#book" className="rt-btn rt-btn--lg rt-btn--glass">
                Book a Visit
              </a>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white/90 pl-1 sm:pl-2">
                <Clock className="w-4 h-4 text-[var(--color-accent-on-dark)]" strokeWidth={2} />
                {BUSINESS.hoursCompact}
              </span>
            </div>
          </div>
        </div>

        {/* Desktop Fronda Inverted-Corner Notch Hosting Compact Booking Form */}
        <div
          className="hidden lg:block rt-hero-notch rt-hero-fade-in"
          style={{ animationDelay: '920ms' }}
        >
          <span aria-hidden="true" className="rt-hero-corner-top" />
          <span aria-hidden="true" className="rt-hero-corner-left" />
          <QuickBookingCard compact />
        </div>
      </div>

      {/* Tablet & Mobile Compact Booking Form (cleanly stacked below rounded hero frame) */}
      <div className="lg:hidden mt-3 sm:mt-4 max-w-2xl mx-auto">
        <QuickBookingCard />
      </div>
    </section>
  );
}
