import { useState } from 'react';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { BUSINESS, SERVICE_AREAS } from '../data/business';
import { useInViewReveal } from '../hooks/useMotion';
import { usePreview } from './PreviewContext';

export function ServiceAreasSection() {
  const { handlePreparedLink } = usePreview();
  const { ref, visible } = useInViewReveal<HTMLDivElement>(0.12);
  const [activeSlug, setActiveSlug] = useState<string>('little-rock');

  const activeArea =
    SERVICE_AREAS.find((area) => area.slug === activeSlug) ?? SERVICE_AREAS[0];

  return (
    <section
      id="service-areas"
      aria-labelledby="areas-title"
      className="rt-section pt-2 sm:pt-4 lg:pt-6 pb-10 sm:pb-12 lg:pb-16"
    >
      <div className="rt-container">
        <div
          ref={ref}
          className={`rounded-[var(--radius-lg)] bg-[var(--color-white)] border border-[var(--color-line)] p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center rt-reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          {/* Left Content Column */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div>
              <span className="rt-eyebrow mb-3">Where We Work</span>
              <h2 id="areas-title" className="rt-h2">
                Proudly Serving Central Arkansas
              </h2>
              <p className="mt-4 text-[var(--color-muted)] text-[1.03rem] leading-[1.6] max-w-[48ch]">
                Based in Little Rock, Rock Town Home Services brings home repairs and improvements
                directly to homeowners throughout Central Arkansas. Whether you need help with an
                urgent repair or you&apos;re planning your next home improvement, give us a call.
              </p>
            </div>

            {/* 9 Primary Service Area Interactive Tags */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.04em] text-[var(--color-muted)] mb-2.5">
                Primary Service Areas
              </p>
              <ul role="list" className="m-0 p-0 list-none flex flex-wrap gap-2">
                {SERVICE_AREAS.map((area) => {
                  const isActive = area.slug === activeSlug;
                  return (
                    <li key={area.slug}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveSlug(area.slug)}
                        onFocus={() => setActiveSlug(area.slug)}
                        onClick={() => setActiveSlug(area.slug)}
                        aria-pressed={isActive}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 cursor-pointer ${
                          isActive
                            ? 'bg-[var(--color-dark)] text-[var(--color-light)] border-[var(--color-dark)]'
                            : 'bg-[var(--color-light)] text-[var(--color-dark)] border-[var(--color-line)] hover:border-[var(--color-dark)]'
                        }`}
                      >
                        <MapPin
                          className={`w-3.5 h-3.5 ${
                            isActive
                              ? 'text-[var(--color-accent-on-dark)]'
                              : 'text-[var(--color-accent-text)]'
                          }`}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        {area.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <p className="text-sm text-[var(--color-muted)] leading-relaxed">
              Not sure if we cover your neighborhood? Give us a call and tell us where you&apos;re
              located.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="/service-areas/"
                onClick={(e) =>
                  handlePreparedLink(e, '/service-areas/', 'Central Arkansas Service Areas')
                }
                className="rt-btn rt-btn--dark"
              >
                Explore Our Service Areas
                <ArrowRight className="w-4 h-4 text-[var(--color-accent-on-dark)]" strokeWidth={2} />
              </a>
              <a href={BUSINESS.phoneHref} className="rt-btn rt-btn--outline">
                <Phone className="w-4 h-4 text-[var(--color-accent-text)]" strokeWidth={2} />
                Call {BUSINESS.phone}
              </a>
            </div>
          </div>

          {/* Right Column: Real Central Arkansas Map Image with Interactive Community Pins */}
          <div className="lg:col-span-6">
            <figure className="m-0 rounded-[var(--radius-md)] bg-[var(--color-tint)] border border-[var(--color-line-strong)] overflow-hidden shadow-[var(--shadow-sm)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src="./images/central-arkansas-map.jpg"
                  alt="Map of Central Arkansas showing Little Rock, North Little Rock, Conway, Benton, Bryant, Sherwood, Jacksonville, Maumelle, and Cabot"
                  width={1120}
                  height={840}
                  loading="lazy"
                  className="rt-map-img w-full h-full object-cover block select-none"
                />

                {/* Soft Service Coverage Highlight Ring Centered on Little Rock */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-[rgba(18,65,21,0.34)] bg-[rgba(18,65,21,0.06)]"
                  style={{
                    left: '50.83%',
                    top: '54%',
                    width: '68%',
                    height: '86%',
                  }}
                />

                {/* Geographically Accurate Interactive Pins */}
                {SERVICE_AREAS.map((area) => {
                  const isActive = area.slug === activeSlug;
                  return (
                    <button
                      key={area.slug}
                      type="button"
                      onClick={() => setActiveSlug(area.slug)}
                      onMouseEnter={() => setActiveSlug(area.slug)}
                      onFocus={() => setActiveSlug(area.slug)}
                      aria-label={`Highlight ${area.name}, Arkansas`}
                      aria-pressed={isActive}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 p-1.5 bg-transparent border-0 cursor-pointer group ${
                        isActive ? 'z-20' : 'z-10 hover:z-20'
                      }`}
                      style={{ left: `${area.left}%`, top: `${area.top}%` }}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="rt-map-pin-pulse absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[rgba(190,131,33,0.48)]"
                        />
                      )}
                      <span
                        aria-hidden="true"
                        className={`relative block rounded-full border-2 border-[var(--color-white)] shadow-md transition-transform duration-200 ${
                          isActive
                            ? 'w-4 h-4 bg-[var(--color-accent)] scale-110 ring-2 ring-[rgba(18,65,21,0.35)]'
                            : area.isBase
                              ? 'w-3.5 h-3.5 bg-[var(--color-dark)] group-hover:scale-125'
                              : 'w-3 h-3 bg-[var(--color-dark)] group-hover:scale-125 group-hover:bg-[var(--color-accent)]'
                        }`}
                      />
                      {isActive && (
                        <span
                          className="pointer-events-none absolute left-1/2 bottom-full mb-1.5 -translate-x-1/2 px-2.5 py-1 rounded-full bg-[var(--color-dark)] text-[var(--color-light)] text-[0.72rem] font-semibold whitespace-nowrap shadow-lg border border-white/20"
                        >
                          {area.name}
                        </span>
                      )}
                    </button>
                  );
                })}

                {/* Compact Cartographic Attribution */}
                <span className="pointer-events-none absolute bottom-1.5 right-2 px-1.5 py-0.5 rounded bg-[rgba(253,249,241,0.82)] text-[0.6rem] leading-none text-[var(--color-muted)]">
                  Map data &copy; Esri, HERE, Garmin, OpenStreetMap contributors
                </span>
              </div>

              <figcaption className="px-5 py-3.5 bg-[var(--color-light)] border-t border-[var(--color-line)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-muted)]">
                <span className="inline-flex items-center gap-2 font-semibold text-[var(--color-dark)]">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full bg-[var(--color-accent)]"
                  />
                  {activeArea.name}, AR
                  {activeArea.isBase ? ' · Home Base (72201)' : ' · Service Area'}
                </span>
                <span>Mobile dispatch · Technicians come directly to your home</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
