import { useState } from 'react';
import { ArrowRight, MapPin, MoveHorizontal } from 'lucide-react';
import { PROJECTS, type ProjectEntry } from '../data/business';
import { useInViewReveal } from '../hooks/useMotion';
import { usePreview } from './PreviewContext';

function FeaturedBeforeAfterCard({ project }: { project: ProjectEntry }) {
  const [dividerPercent, setDividerPercent] = useState(44);
  const [mode, setMode] = useState<'compare' | 'before' | 'after'>('compare');

  const effectiveSplit = mode === 'before' ? 100 : mode === 'after' ? 0 : dividerPercent;

  return (
    <figure className="rt-project-card m-0 h-full min-h-[30rem] sm:min-h-[32rem] lg:min-h-[38rem] select-none">
      {/* After Image (Base — right side) */}
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Before Image (Clipped left side matching the vertical divider position) */}
      {project.beforeImage && (
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - effectiveSplit}% 0 0)` }}
        >
          <img
            src={project.beforeImage}
            alt={project.beforeImageAlt ?? project.imageAlt}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </div>
      )}

      {/* Vertical Split Divider Line & Handle */}
      {project.beforeImage && effectiveSplit > 0 && effectiveSplit < 100 && (
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 z-[3] w-0.5 bg-white/90 pointer-events-none shadow-md"
          style={{ left: `${effectiveSplit}%` }}
        >
          <span className="absolute top-[40%] -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[var(--color-white)] text-[var(--color-dark)] border-2 border-[var(--color-accent)] shadow-lg grid place-items-center">
            <MoveHorizontal className="w-4 h-4" strokeWidth={2.2} />
          </span>
        </div>
      )}

      {/* Bottom Scrim for Crisp Caption Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-t from-[rgba(8,28,9,0.92)] via-[rgba(9,31,10,0.4)] to-transparent"
      />

      {/* Top Controls: Before & After Toggle */}
      <div className="absolute top-4 left-4 right-4 z-[6] flex flex-wrap items-center justify-between gap-2">
        <span className="px-3 py-1.5 rounded-full bg-[var(--color-chip-surface)] text-[var(--color-dark)] text-[0.74rem] font-semibold leading-none shadow-sm">
          Before &amp; After
        </span>

        {project.beforeImage && (
          <div
            role="group"
            aria-label="Toggle before and after view"
            className="inline-flex items-center p-0.5 rounded-full bg-[rgba(11,41,13,0.74)] border border-white/25 backdrop-blur-md"
          >
            {(['before', 'compare', 'after'] as const).map((tab) => {
              const active = mode === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setMode(tab)}
                  aria-pressed={active}
                  className={`px-2.5 py-1 rounded-full text-[0.72rem] font-semibold capitalize border-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                      : 'bg-transparent text-white/90 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Caption Overlay */}
      <figcaption className="absolute inset-x-0 bottom-0 z-[5] p-5 sm:p-7 text-white">
        <div className="flex flex-wrap items-center gap-2 text-xs text-white/90 mb-2">
          <span className="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 font-semibold">
            {project.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[var(--color-accent-on-dark)]" strokeWidth={2} />
            {project.location}
          </span>
        </div>

        <h3
          className="text-white leading-[1.1] tracking-[-0.03em]"
          style={{ fontSize: 'var(--text-xl)', fontWeight: 690 }}
        >
          {project.title}
        </h3>

        <p className="mt-2 text-sm sm:text-[0.98rem] text-white/90 leading-relaxed max-w-[52ch]">
          {project.description}
        </p>

        <ul role="list" className="m-0 mt-3 p-0 list-none flex flex-wrap gap-1.5">
          {project.scope.map((item) => (
            <li
              key={item}
              className="px-2.5 py-0.5 rounded-full bg-white/12 border border-white/18 text-[0.72rem] font-medium text-white/95"
            >
              {item}
            </li>
          ))}
        </ul>

        {project.beforeImage && (
          <div className="mt-4 flex items-center gap-3 max-w-sm">
            <label htmlFor="before-after-slider" className="text-xs font-semibold text-white/90 shrink-0">
              Before
            </label>
            <input
              id="before-after-slider"
              type="range"
              min={0}
              max={100}
              value={effectiveSplit}
              aria-label="Compare before and after kitchen photos"
              onChange={(e) => {
                setMode('compare');
                setDividerPercent(Number(e.target.value));
              }}
              className="w-full accent-[#BE8321] cursor-ew-resize"
            />
            <span className="text-xs font-semibold text-white/90 shrink-0">After</span>
          </div>
        )}
      </figcaption>
    </figure>
  );
}

function StandardProjectCard({
  project,
  className = '',
}: {
  project: ProjectEntry;
  className?: string;
}) {
  const { handlePreparedLink } = usePreview();

  return (
    <figure className={`rt-project-card m-0 ${className}`}>
      <a
        href={project.href}
        onClick={(e) => handlePreparedLink(e, project.href, project.title)}
        className="block relative w-full h-full no-underline text-white"
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="rt-project-photo absolute inset-0 w-full h-full object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[rgba(8,28,9,0.92)] via-[rgba(9,31,10,0.34)] to-transparent"
        />

        <span className="absolute top-3.5 left-3.5 z-[3] inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--color-chip-surface)] text-[var(--color-dark)] text-[0.72rem] font-semibold leading-none shadow-sm">
          <MapPin className="w-3 h-3 text-[var(--color-accent-text)]" strokeWidth={2.2} aria-hidden="true" />
          {project.location}
        </span>

        <figcaption className="absolute inset-x-0 bottom-0 z-[3] p-5 text-white">
          <p className="text-[0.75rem] font-semibold text-[var(--color-accent-on-dark)] mb-1">
            {project.category}
          </p>

          <h3
            className="text-white text-[1.22rem] sm:text-[1.32rem] leading-[1.15] tracking-[-0.025em]"
            style={{ fontWeight: 690 }}
          >
            {project.title}
          </h3>

          <div className="rt-project-expand">
            <div>
              <p className="pt-2 text-[0.88rem] text-white/88 leading-snug">
                {project.description}
              </p>
              <p className="pt-2 text-[0.75rem] font-medium text-[var(--color-accent-on-dark)]">
                {project.scope.join(' · ')}
              </p>
            </div>
          </div>
        </figcaption>
      </a>
    </figure>
  );
}

export function ProjectsSection() {
  const { handlePreparedLink } = usePreview();
  const { ref, visible } = useInViewReveal<HTMLDivElement>(0.08);

  const [featured, sideTop, sideBottom, bottomOne, bottomTwo, bottomThree] = PROJECTS;

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="rt-section pb-8 sm:pb-10 lg:pb-14"
    >
      <div className="rt-container">
        <div className="rt-section-head">
          <div className="rt-section-head-main">
            <span className="rt-eyebrow">Our Work</span>
            <h2 id="projects-title" className="rt-h2">
              Real Homes. Real Improvements.
            </h2>
          </div>
          <p className="rt-lede">
            Explore the kinds of repairs and improvements Rock Town Home Services provides for
            homes throughout Central Arkansas.
          </p>
        </div>

        {/* Asymmetric 12-Column Bento Grid (6 completed projects) */}
        <div ref={ref} className={`rt-reveal ${visible ? 'is-visible' : ''}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            <div className="lg:col-span-7">
              <FeaturedBeforeAfterCard project={featured} />
            </div>
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 sm:gap-6">
              <StandardProjectCard project={sideTop} className="min-h-[18rem]" />
              <StandardProjectCard project={sideBottom} className="min-h-[18rem]" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mt-5 sm:mt-6">
            <StandardProjectCard project={bottomOne} className="min-h-[19rem]" />
            <StandardProjectCard project={bottomTwo} className="min-h-[19rem]" />
            <StandardProjectCard project={bottomThree} className="min-h-[19rem]" />
          </div>
        </div>

        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm sm:text-base text-[var(--color-muted)] max-w-[52ch]">
            Have a repair or upgrade in mind? Every project starts with one call and a clear
            walk-through at your home.
          </p>
          <a
            href="/projects/"
            onClick={(e) => handlePreparedLink(e, '/projects/', 'Recent Projects')}
            className="rt-btn rt-btn--dark"
          >
            View All Projects
            <ArrowRight className="w-4 h-4 text-[var(--color-accent-on-dark)]" strokeWidth={2} />
          </a>
        </div>
      </div>
    </section>
  );
}
