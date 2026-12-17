import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Search } from 'lucide-react';
import {
  ALL_SERVICES_AZ,
  SERVICE_CATEGORIES,
  SERVICE_LETTERS,
} from '../data/services';
import { useInViewReveal } from '../hooks/useMotion';
import { usePreview } from './PreviewContext';

export function ServicesSection() {
  const { handlePreparedLink } = usePreview();
  const { ref, visible } = useInViewReveal<HTMLDivElement>(0.08);
  const [selectedLetter, setSelectedLetter] = useState<string>('ALL');
  const [query, setQuery] = useState('');

  const featuredCategory = SERVICE_CATEGORIES[0];
  const standardCategories = SERVICE_CATEGORIES.slice(1);

  const filteredServices = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return ALL_SERVICES_AZ.filter((service) => {
      const matchesLetter =
        selectedLetter === 'ALL' ||
        service.name[0].toUpperCase() === selectedLetter;
      const matchesQuery =
        !trimmed ||
        service.name.toLowerCase().includes(trimmed) ||
        service.categoryName.toLowerCase().includes(trimmed);
      return matchesLetter && matchesQuery;
    });
  }, [selectedLetter, query]);

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="rt-section pt-12 sm:pt-16 lg:pt-20"
    >
      <div className="rt-container">
        {/* Fronda Asymmetric Section Heading */}
        <div className="rt-section-head">
          <div className="rt-section-head-main">
            <span className="rt-eyebrow">Our Services</span>
            <h2 id="services-title" className="rt-h2">
              What Can We Fix?
            </h2>
          </div>
          <p className="rt-lede">
            From a leaking faucet to a new roof, Rock Town Home Services brings your home repair
            and improvement needs together in one place. Explore our services and find the right
            help for your home.
          </p>
        </div>

        {/* 8 Service Categories Grid (Fronda featured 2-col + standard cards = balanced 3x3) */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-11 lg:gap-y-12"
        >
          {/* Category 01 — Featured Horizontal Card */}
          <article
            className={`md:col-span-2 rounded-[var(--radius-lg)] bg-[var(--color-tint)] overflow-hidden grid grid-cols-1 sm:grid-cols-12 rt-media-zoom rt-reveal ${
              visible ? 'is-visible' : ''
            }`}
          >
            <figure className="sm:col-span-6 m-0 relative overflow-hidden bg-[var(--color-tint-strong)] aspect-[4/3] sm:aspect-auto sm:min-h-[24rem]">
              <a
                href={featuredCategory.url}
                aria-label={featuredCategory.name}
                onClick={(e) =>
                  handlePreparedLink(e, featuredCategory.url, featuredCategory.name)
                }
                className="block w-full h-full"
              >
                <img
                  src={featuredCategory.image}
                  alt={featuredCategory.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </a>
            </figure>

            <div className="sm:col-span-6 p-6 sm:p-8 lg:p-9 flex flex-col gap-3.5">
              <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-[var(--color-dark)] text-[var(--color-light)] text-xs font-semibold">
                Category {featuredCategory.code} · {featuredCategory.services.length} Services
              </span>

              <h3
                className="text-[var(--color-dark)] leading-[1.08] tracking-[-0.035em]"
                style={{ fontSize: 'var(--text-xl)', fontWeight: 690 }}
              >
                <a
                  href={featuredCategory.url}
                  onClick={(e) =>
                    handlePreparedLink(e, featuredCategory.url, featuredCategory.name)
                  }
                  className="no-underline text-inherit hover:text-[var(--color-accent-text-tint)] transition-colors"
                >
                  {featuredCategory.name}
                </a>
              </h3>

              <p className="text-[var(--color-muted)] text-[0.98rem] leading-[1.55] max-w-[38ch]">
                {featuredCategory.description}
              </p>

              <ul role="list" className="m-0 my-1 p-0 list-none grid gap-2">
                {featuredCategory.services.map((service) => (
                  <li key={service.slug} className="flex items-start gap-2.5 text-[0.94rem] leading-snug">
                    <Check
                      className="w-[1.1rem] h-[1.1rem] text-[var(--color-dark)] shrink-0 mt-0.5"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <a
                      href={service.href}
                      onClick={(e) =>
                        handlePreparedLink(e, service.href, service.name)
                      }
                      className="text-[var(--color-dark)] font-medium no-underline hover:underline underline-offset-4"
                    >
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="pt-4 mt-auto border-t border-[var(--color-line-strong)] flex items-center justify-between gap-3">
                <a
                  href={featuredCategory.url}
                  onClick={(e) =>
                    handlePreparedLink(e, featuredCategory.url, featuredCategory.name)
                  }
                  className="rt-btn rt-btn--dark"
                >
                  {featuredCategory.cta}
                  <ArrowRight className="w-4 h-4 text-[var(--color-accent-on-dark)]" strokeWidth={2} />
                </a>
              </div>
            </div>
          </article>

          {/* Categories 02–08 — Standard Fronda Service Cards */}
          {standardCategories.map((category, idx) => {
            const isLast = idx === standardCategories.length - 1;
            return (
              <article
                key={category.id}
                className={`flex flex-col gap-3 rt-media-zoom rt-reveal ${
                  isLast ? 'md:col-span-2 lg:col-span-1' : ''
                } ${visible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${Math.min((idx + 1) * 70, 420)}ms` }}
              >
                <figure
                  className={`m-0 mb-1 relative overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-tint)] ${
                    isLast ? 'aspect-[16/9] lg:aspect-[16/10]' : 'aspect-[16/10]'
                  }`}
                >
                  <a
                    href={category.url}
                    aria-label={category.name}
                    onClick={(e) => handlePreparedLink(e, category.url, category.name)}
                    className="block w-full h-full"
                  >
                    <img
                      src={category.image}
                      alt={category.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-[var(--color-chip-surface)] text-[var(--color-dark)] text-xs font-semibold leading-none shadow-sm">
                      Category {category.code} · {category.services.length} Services
                    </span>
                  </a>
                </figure>

                <h3
                  className="text-[var(--color-dark)] leading-[1.12] tracking-[-0.028em]"
                  style={{ fontSize: 'var(--text-lg)', fontWeight: 690 }}
                >
                  <a
                    href={category.url}
                    onClick={(e) => handlePreparedLink(e, category.url, category.name)}
                    className="no-underline text-inherit hover:text-[var(--color-accent-text)] transition-colors"
                  >
                    {category.name}
                  </a>
                </h3>

                <p className="text-[var(--color-muted)] text-[0.95rem] leading-[1.52]">
                  {category.description}
                </p>

                <ul
                  role="list"
                  className="m-0 mt-0.5 p-0 list-none flex flex-wrap gap-1.5"
                >
                  {category.services.map((service) => (
                    <li key={service.slug}>
                      <a
                        href={service.href}
                        onClick={(e) => handlePreparedLink(e, service.href, service.name)}
                        className="inline-block px-2.5 py-1 rounded-full bg-[var(--color-white)] border border-[var(--color-line)] text-[0.78rem] font-medium text-[var(--color-dark)] no-underline hover:border-[var(--color-dark)] hover:bg-[var(--color-tint)] transition-colors"
                      >
                        {service.name}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 mt-auto">
                  <a
                    href={category.url}
                    onClick={(e) => handlePreparedLink(e, category.url, category.name)}
                    className="rt-inline-link"
                  >
                    {category.cta}
                    <ArrowRight className="w-4 h-4" strokeWidth={2} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Complete A–Z Directory of All 38 Home Services (Dark Striped Card) */}
        <div
          id="services-directory"
          className="mt-16 sm:mt-20 lg:mt-24 rounded-[var(--radius-lg)] bg-[var(--color-dark)] text-[var(--color-light)] border border-[var(--color-line-on-dark)] p-6 sm:p-9 lg:p-12 scroll-mt-28 relative overflow-hidden isolate rt-on-dark shadow-[var(--shadow-md)]"
        >
          <div aria-hidden="true" className="rt-radial-wash" />
          <div aria-hidden="true" className="rt-stripes" />

          <div className="relative z-[1]">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-7 border-b border-[var(--color-line-on-dark)]">
              <div className="max-w-xl">
                <span className="rt-eyebrow rt-eyebrow--dark mb-2.5">A–Z Service Directory</span>
                <h3
                  className="text-[var(--color-light)] leading-[1.08] tracking-[-0.035em]"
                  style={{ fontSize: 'var(--text-xl)', fontWeight: 690 }}
                >
                  Explore All 38 Home Services
                </h3>
                <p className="text-[var(--color-muted-on-dark)] text-[1rem] mt-2.5 leading-relaxed">
                  Whatever needs fixing, start here. Find the service you need and tell us how we
                  can help.
                </p>
              </div>

              <div className="w-full lg:w-72">
                <label htmlFor="service-directory-search" className="sr-only">
                  Filter all 38 home services
                </label>
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[var(--color-accent-on-dark)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <input
                    id="service-directory-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter services..."
                    className="rt-input rt-input--compact rt-input--dark rt-input--search"
                  />
                </div>
              </div>
            </div>

            {/* A–Z Letter Filter Rail */}
            <div
              role="group"
              aria-label="Filter services alphabetically"
              className="flex flex-wrap items-center gap-1.5 py-5"
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedLetter('ALL');
                  setQuery('');
                }}
                aria-pressed={selectedLetter === 'ALL'}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedLetter === 'ALL'
                    ? 'bg-[var(--color-accent)] text-[var(--color-accent-ink)] border-[var(--color-accent)]'
                    : 'bg-white/[0.06] text-[var(--color-light)] border-[var(--color-line-on-dark-strong)] hover:border-[var(--color-accent-on-dark)] hover:text-[var(--color-accent-on-dark)]'
                }`}
              >
                All (38)
              </button>
              {SERVICE_LETTERS.map((letter) => {
                const active = selectedLetter === letter;
                return (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => setSelectedLetter(letter)}
                    aria-pressed={active}
                    className={`w-8 h-8 rounded-full text-xs font-semibold border transition-colors cursor-pointer grid place-items-center ${
                      active
                        ? 'bg-[var(--color-accent)] text-[var(--color-accent-ink)] border-[var(--color-accent)]'
                        : 'bg-transparent text-[var(--color-light)] border-[var(--color-line-on-dark)] hover:border-[var(--color-accent-on-dark)] hover:bg-white/[0.08]'
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>

            {/* Alphabetical Service Link List */}
            {filteredServices.length > 0 ? (
              <ul
                role="list"
                className="m-0 p-0 list-none grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0"
              >
                {filteredServices.map((service) => (
                  <li
                    key={service.slug}
                    className="border-b border-[var(--color-line-on-dark)]"
                  >
                    <a
                      href={service.href}
                      onClick={(e) => handlePreparedLink(e, service.href, service.name)}
                      className="group py-3 flex items-center justify-between gap-3 text-[0.95rem] font-medium text-[var(--color-light)] no-underline hover:text-[var(--color-accent-on-dark)] transition-colors"
                    >
                      <span className="leading-snug">{service.name}</span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[var(--color-muted-on-dark)] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-accent-on-dark)]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="py-10 text-center rounded-2xl bg-white/[0.05] border border-[var(--color-line-on-dark)]">
                <p className="text-[var(--color-light)] font-semibold">
                  No matching services found.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedLetter('ALL');
                    setQuery('');
                  }}
                  className="rt-btn rt-btn--sm rt-btn--outline-dark mt-3"
                >
                  Show All 38 Services
                </button>
              </div>
            )}

            {/* Directory Footer CTA */}
            <div className="mt-8 pt-6 border-t border-[var(--color-line-on-dark)] flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[var(--color-muted-on-dark)]">
                Showing <strong className="text-[var(--color-light)]">{filteredServices.length}</strong>{' '}
                of <strong className="text-[var(--color-light)]">38</strong> individual home
                services (A–Z).
              </p>
              <a
                href="/services/"
                onClick={(e) => handlePreparedLink(e, '/services/', 'All 38 Home Services')}
                className="rt-btn rt-btn--accent"
              >
                View All Services
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
