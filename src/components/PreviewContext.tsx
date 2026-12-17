import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { CalendarCheck, Phone, X } from 'lucide-react';
import { BUSINESS } from '../data/business';

interface RouteNoticeData {
  url: string;
  label: string;
}

interface PreviewContextValue {
  notifyFuturePage: (url: string, label: string) => void;
  handlePreparedLink: (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string,
    label: string
  ) => void;
  selectedServicesForBooking: string[];
  requestServiceInBooking: (serviceName: string) => void;
  clearPreselectedTrigger: () => void;
}

const PreviewContext = createContext<PreviewContextValue | null>(null);

export function PreviewProvider({ children }: { children: React.ReactNode }) {
  const [notice, setNotice] = useState<RouteNoticeData | null>(null);
  const [selectedServicesForBooking, setSelectedServicesForBooking] = useState<string[]>([]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 5500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const notifyFuturePage = useCallback((url: string, label: string) => {
    setNotice({ url, label });
  }, []);

  const handlePreparedLink = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, url: string, label: string) => {
      if (
        url.startsWith('#') ||
        url.startsWith('tel:') ||
        url.startsWith('mailto:') ||
        url.startsWith('http://') ||
        url.startsWith('https://')
      ) {
        return;
      }
      e.preventDefault();
      setNotice({ url, label });
    },
    []
  );

  const requestServiceInBooking = useCallback((serviceName: string) => {
    setSelectedServicesForBooking([serviceName]);
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const clearPreselectedTrigger = useCallback(() => {
    setSelectedServicesForBooking([]);
  }, []);

  return (
    <PreviewContext.Provider
      value={{
        notifyFuturePage,
        handlePreparedLink,
        selectedServicesForBooking,
        requestServiceInBooking,
        clearPreselectedTrigger,
      }}
    >
      {children}

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-5 right-4 left-4 md:left-auto z-[90] md:max-w-sm rounded-2xl bg-[var(--color-dark)] text-[var(--color-light)] border border-[var(--color-line-on-dark-strong)] px-4 py-3.5 shadow-[var(--shadow-lg)] flex items-start gap-3 rt-on-dark"
          style={{ animation: 'rtMegaIn 240ms cubic-bezier(0.2, 0.8, 0.2, 1) both' }}
        >
          <span className="w-8 h-8 rounded-full bg-[var(--color-pine-soft)] text-[var(--color-accent-on-dark)] grid place-items-center shrink-0 mt-0.5">
            <CalendarCheck className="w-4 h-4" strokeWidth={2} />
          </span>
          <div className="min-w-0 flex-1 text-sm leading-snug">
            <p className="font-semibold text-[var(--color-light)] truncate">{notice.label}</p>
            <p className="text-xs text-[var(--color-muted-on-dark)] mt-1">
              Ready to get started? Book your visit below or call our team anytime.
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const book = document.getElementById('book');
                  if (book) book.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  setNotice(null);
                }}
                className="px-3 py-1.5 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)] text-xs font-semibold border-0 cursor-pointer hover:bg-[var(--color-accent-hover)] transition-colors"
              >
                Book a Visit
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-[var(--color-line-on-dark-strong)] text-xs font-semibold text-[var(--color-light)] no-underline hover:border-white transition-colors"
              >
                <Phone className="w-3 h-3 text-[var(--color-accent-on-dark)]" strokeWidth={2} />
                {BUSINESS.phone}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss notification"
            className="w-7 h-7 rounded-full hover:bg-white/10 grid place-items-center text-[var(--color-muted-on-dark)] hover:text-white shrink-0 cursor-pointer bg-transparent border-0"
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>
      )}
    </PreviewContext.Provider>
  );
}

export function usePreview() {
  const ctx = useContext(PreviewContext);
  if (!ctx) throw new Error('usePreview must be used within PreviewProvider');
  return ctx;
}
