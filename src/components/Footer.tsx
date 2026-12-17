import { ArrowRight, Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import {
  BUSINESS,
  FOOTER_COMPANY_LINKS,
  FOOTER_LEGAL_LINKS,
} from '../data/business';
import { SERVICE_CATEGORIES } from '../data/services';
import { BrandMark } from './BrandMark';
import { usePreview } from './PreviewContext';

export function Footer() {
  const { handlePreparedLink } = usePreview();
  const currentYear = new Date().getFullYear();

  return (
    <footer aria-label="Site footer" className="rt-footer-band rt-on-dark">
      <div aria-hidden="true" className="rt-stripes" />

      <div className="rt-container relative z-[1]">
        {/* Top 4-Column Footer Grid (Fronda exact hairline divider & column weights) */}
        <div className="pt-12 sm:pt-16 pb-10 border-t border-[var(--color-line-on-dark)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1.2fr)_minmax(0,0.88fr)_minmax(0,1.2fr)] gap-x-8 xl:gap-x-12 gap-y-10">
          {/* Brand Column */}
          <div className="flex flex-col items-start gap-5">
            <a
              href="#top"
              aria-label={`${BUSINESS.name} — Back to top`}
              className="inline-flex items-center no-underline rounded-full"
            >
              <BrandMark tone="dark" />
            </a>
            <p className="text-[var(--color-muted-on-dark)] text-[0.98rem] leading-[1.58] max-w-[28ch]">
              {BUSINESS.footerDescription}
            </p>
            <a href="#book" className="rt-btn rt-btn--accent mt-1">
              Book a Visit
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </a>
          </div>

          {/* Services Column (All 8 categories) */}
          <nav aria-label="Services">
            <h2 className="text-[var(--text-sm)] font-semibold text-[var(--color-accent-on-dark)] tracking-normal mb-4">
              Services
            </h2>
            <ul role="list" className="m-0 p-0 list-none space-y-2">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <a
                    href={category.url}
                    onClick={(e) => handlePreparedLink(e, category.url, category.name)}
                    className="text-[0.92rem] leading-snug text-[var(--color-muted-on-dark)] hover:text-[var(--color-light)] no-underline hover:underline underline-offset-4 transition-colors inline-block"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company Links Column */}
          <nav aria-label="Company">
            <h2 className="text-[var(--text-sm)] font-semibold text-[var(--color-accent-on-dark)] tracking-normal mb-4">
              Company
            </h2>
            <ul role="list" className="m-0 p-0 list-none space-y-2">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handlePreparedLink(e, link.href, link.label)}
                    className="text-[0.92rem] leading-snug text-[var(--color-muted-on-dark)] hover:text-[var(--color-light)] no-underline hover:underline underline-offset-4 transition-colors inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact, License & Social Column */}
          <div>
            <h2 className="text-[var(--text-sm)] font-semibold text-[var(--color-accent-on-dark)] tracking-normal mb-4">
              Contact
            </h2>
            <ul role="list" className="m-0 p-0 list-none space-y-3 text-[0.92rem] text-[var(--color-muted-on-dark)]">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="w-4 h-4 text-[var(--color-accent-on-dark)] shrink-0 mt-1"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS.phoneHref}
                  className="text-[var(--color-light)] font-semibold no-underline hover:text-[var(--color-accent-on-dark)] transition-colors"
                >
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="w-4 h-4 text-[var(--color-accent-on-dark)] shrink-0 mt-1"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS.emailHref}
                  className="text-[var(--color-muted-on-dark)] hover:text-[var(--color-light)] no-underline hover:underline underline-offset-4 break-all transition-colors"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[var(--color-accent-on-dark)] shrink-0 mt-1"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <span className="leading-snug">{BUSINESS.locationFull}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="w-4 h-4 text-[var(--color-accent-on-dark)] shrink-0 mt-1"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <span className="leading-snug">{BUSINESS.hoursFooter}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck
                  className="w-4 h-4 text-[var(--color-accent-on-dark)] shrink-0 mt-1"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <span className="leading-snug">{BUSINESS.licenseLabel}</span>
              </li>
            </ul>

            {/* Social Media Links */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <a
                href={BUSINESS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Rock Town Home Services on Facebook"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[var(--color-line-on-dark-strong)] text-xs font-semibold text-[var(--color-light)] no-underline hover:border-[var(--color-accent-on-dark)] hover:text-[var(--color-accent-on-dark)] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3Z" />
                </svg>
                Facebook
              </a>
              <a
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Rock Town Home Services on Instagram"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[var(--color-line-on-dark-strong)] text-xs font-semibold text-[var(--color-light)] no-underline hover:border-[var(--color-accent-on-dark)] hover:text-[var(--color-accent-on-dark)] transition-colors"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
                </svg>
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="py-6 border-t border-[var(--color-line-on-dark)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[0.86rem] text-[var(--color-muted-on-dark)]">
          <p>
            &copy; {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handlePreparedLink(e, link.href, link.label)}
                className="text-[var(--color-muted-on-dark)] hover:text-[var(--color-light)] no-underline hover:underline underline-offset-4 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Fronda Signature Cropped Tonal Display Wordmark */}
      <div aria-hidden="true" className="rt-footer-wordmark px-2">
        Rock Town
      </div>
    </footer>
  );
}
