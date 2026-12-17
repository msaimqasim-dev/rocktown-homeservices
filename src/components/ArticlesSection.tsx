import { ArrowRight } from 'lucide-react';
import { ARTICLES } from '../data/business';
import { useInViewReveal } from '../hooks/useMotion';
import { usePreview } from './PreviewContext';

export function ArticlesSection() {
  const { handlePreparedLink } = usePreview();
  const { ref, visible } = useInViewReveal<HTMLDivElement>(0.1);

  return (
    <section
      id="articles"
      aria-labelledby="articles-title"
      className="rt-section pt-6 sm:pt-8 lg:pt-10 pb-10 sm:pb-12 lg:pb-16"
    >
      <div className="rt-container">
        <div className="rt-section-head">
          <div className="rt-section-head-main">
            <span className="rt-eyebrow">From Our Blog</span>
            <h2 id="articles-title" className="rt-h2">
              Helpful Tips for a Better Home
            </h2>
          </div>
          <p className="rt-lede">
            From preparing your air conditioner for an Arkansas summer to protecting your home
            during storm season, explore practical tips for keeping your home in good shape
            throughout the year.
          </p>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-10"
        >
          {ARTICLES.map((article, index) => (
            <article
              key={article.id}
              className={`flex flex-col gap-3 rt-media-zoom rt-reveal ${
                visible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${index * 85}ms` }}
            >
              <figure className="m-0 mb-1 relative aspect-[16/10] rounded-[var(--radius-md)] overflow-hidden bg-[var(--color-tint)]">
                <a
                  href={article.href}
                  aria-label={article.title}
                  onClick={(e) => handlePreparedLink(e, article.href, article.title)}
                  className="block w-full h-full"
                >
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-[var(--color-chip-surface)] text-[var(--color-dark)] text-xs font-semibold leading-none shadow-sm">
                    {article.category}
                  </span>
                </a>
              </figure>

              <span className="text-[0.76rem] font-semibold text-[var(--color-accent-text)]">
                {article.readTime}
              </span>

              <h3
                className="text-[var(--color-dark)] leading-[1.15] tracking-[-0.025em]"
                style={{ fontSize: 'var(--text-lg)', fontWeight: 690 }}
              >
                <a
                  href={article.href}
                  onClick={(e) => handlePreparedLink(e, article.href, article.title)}
                  className="no-underline text-inherit hover:text-[var(--color-accent-text)] transition-colors"
                >
                  {article.title}
                </a>
              </h3>

              <p className="text-[var(--color-muted)] text-[0.95rem] leading-[1.56]">
                {article.description}
              </p>

              <div className="pt-2 mt-auto">
                <a
                  href={article.href}
                  onClick={(e) => handlePreparedLink(e, article.href, article.title)}
                  className="rt-inline-link"
                >
                  Read Article
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 sm:mt-12">
          <a
            href="/blog/"
            onClick={(e) => handlePreparedLink(e, '/blog/', 'Seasonal Tips & Articles')}
            className="rt-btn rt-btn--outline"
          >
            View All Articles
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </a>
        </div>
      </div>
    </section>
  );
}
