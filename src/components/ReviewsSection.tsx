import { ArrowRight, Star } from 'lucide-react';
import { REVIEWS, REVIEW_SUMMARY } from '../data/business';
import { useInViewReveal } from '../hooks/useMotion';
import { usePreview } from './PreviewContext';

function StarRow({
  count = 5,
  size = 'sm',
  tone = 'gold',
}: {
  count?: number;
  size?: 'sm' | 'md';
  tone?: 'gold' | 'dark';
}) {
  const iconClass = size === 'md' ? 'w-5 h-5' : 'w-4 h-4';
  const colorClass =
    tone === 'dark' ? 'text-[var(--color-dark)]' : 'text-[var(--color-accent)]';

  return (
    <span
      role="img"
      aria-label={`${count} out of 5 stars`}
      className={`inline-flex items-center gap-0.5 ${colorClass}`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={iconClass}
          fill={i < count ? 'currentColor' : 'none'}
          strokeWidth={1.7}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export function ReviewsSection() {
  const { handlePreparedLink } = usePreview();
  const { ref, visible } = useInViewReveal<HTMLDivElement>(0.08);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="rt-section-band bg-[var(--color-tint)] mt-[var(--frame-inset)]"
    >
      <div className="rt-container">
        {/* Sticky Left Summary + Right 2-Column Masonry Wall */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] gap-12 lg:gap-16 xl:gap-20 items-start">
          <div className="lg:sticky lg:top-[7rem] flex flex-col gap-6">
            <div>
              <span className="rt-eyebrow rt-eyebrow--tint mb-3">Customer Experiences</span>
              <h2 id="reviews-title" className="rt-h2 max-w-[12ch]">
                What Our Neighbors Are Saying
              </h2>
              <p className="mt-4 text-[var(--color-muted)] text-[1.05rem] leading-[1.58] max-w-[36ch]">
                See what Central Arkansas homeowners have to say about their experience with Rock
                Town Home Services.
              </p>
            </div>

            {/* Rating Score & Breakdown Bars */}
            <div className="flex flex-col gap-5 max-w-[22rem]">
              <div className="flex items-center gap-4">
                <span
                  className="text-[var(--color-dark)] leading-[0.82] tracking-[-0.06em]"
                  style={{
                    fontSize: 'clamp(4.2rem, 3.3rem + 3.4vw, 6.2rem)',
                    fontWeight: 690,
                  }}
                >
                  {REVIEW_SUMMARY.average}
                </span>
                <div className="flex flex-col gap-1.5">
                  <StarRow count={5} size="md" tone="dark" />
                  <span className="text-sm text-[var(--color-muted)] font-medium">
                    {REVIEW_SUMMARY.totalLabel}
                  </span>
                </div>
              </div>

              <ul
                role="list"
                aria-label="Rating breakdown"
                className="m-0 p-0 list-none grid gap-2"
              >
                {REVIEW_SUMMARY.breakdown.map((row) => (
                  <li
                    key={row.label}
                    className="grid grid-cols-[2.7rem_minmax(0,1fr)_2.5rem] items-center gap-3 text-xs font-semibold text-[var(--color-dark)]"
                  >
                    <span>{row.label}</span>
                    <span className="h-1.5 rounded-full bg-[rgba(18,65,21,0.12)] overflow-hidden">
                      <span
                        className="block h-full rounded-full bg-[var(--color-dark)] transition-all duration-700"
                        style={{ width: `${row.percent}%` }}
                      />
                    </span>
                    <span className="text-right font-medium text-[var(--color-muted)]">
                      {row.percent}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-1">
              <a
                href="/reviews/"
                onClick={(e) => handlePreparedLink(e, '/reviews/', 'Customer Reviews')}
                className="rt-btn rt-btn--dark"
              >
                View All Reviews
                <ArrowRight className="w-4 h-4 text-[var(--color-accent-on-dark)]" strokeWidth={2} />
              </a>
            </div>
          </div>

          {/* 6-Card Masonry Testimonial Wall */}
          <div ref={ref} className="rt-reviews-wall">
            {REVIEWS.map((review, index) => (
              <figure
                key={review.id}
                className={`rt-review-card m-0 flex flex-col rt-reveal ${
                  visible ? 'is-visible' : ''
                }`}
                style={{ transitionDelay: `${Math.min(index * 70, 350)}ms` }}
              >
                {review.featuredPhoto && (
                  <div className="aspect-[16/10] bg-[var(--color-light)] overflow-hidden">
                    <img
                      src={review.featuredPhoto}
                      alt={review.featuredPhotoAlt ?? review.serviceName}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                <div className="p-6 flex flex-col gap-5">
                  <StarRow count={review.rating} size="sm" tone="gold" />

                  <blockquote className="m-0 text-[var(--color-dark)] text-[1.03rem] leading-[1.52] tracking-[-0.012em] font-medium">
                    &ldquo;{review.reviewText}&rdquo;
                  </blockquote>

                  <figcaption className="flex items-center gap-3 pt-4 border-t border-[var(--color-line)]">
                    <img
                      src={review.avatar}
                      alt={review.avatarAlt}
                      width={44}
                      height={44}
                      loading="lazy"
                      className="w-11 h-11 rounded-full object-cover object-top bg-[var(--color-tint)] shrink-0"
                    />
                    <span className="min-w-0 flex flex-col">
                      <span className="text-[0.94rem] font-semibold text-[var(--color-dark)] truncate">
                        {review.customerName}
                      </span>
                      <span className="text-[0.82rem] text-[var(--color-muted)] truncate">
                        {review.serviceName}, {review.customerTown}
                      </span>
                    </span>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
