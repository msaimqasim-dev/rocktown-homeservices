interface BrandMarkProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Standalone Rock Town Home Services logo mark and wordmark with a fully
 * transparent background (no filled backdrop or badge).
 * Combines a double-pitched craftsman roof and four-pane window rising over a
 * faceted stone/rock foundation ridge.
 */
export function BrandMark({
  tone = 'light',
  compact = false,
  className = '',
}: BrandMarkProps) {
  const isDarkSurface = tone === 'dark';
  const primary = isDarkSurface ? '#FDF9F1' : '#124115';
  const accent = isDarkSurface ? '#E3B258' : '#BE8321';
  const accentMuted = isDarkSurface ? '#C89234' : '#8C5F12';
  const textColor = isDarkSurface
    ? 'text-[var(--color-light)]'
    : 'text-[var(--color-dark)]';
  const subColor = isDarkSurface
    ? 'text-[var(--color-accent-on-dark)]'
    : 'text-[var(--color-accent-text)]';

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <svg
        width={compact ? 38 : 46}
        height={compact ? 32 : 39}
        viewBox="0 0 46 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 overflow-visible"
      >
        {/* Subtle craftsman chimney */}
        <path
          d="M32.5 5.2H36.8V13.1L32.5 9.6V5.2Z"
          fill={primary}
        />

        {/* Primary overhanging pitched craftsman roofline */}
        <path
          d="M2.2 18.8L23 2.2L43.8 18.8L41.4 21.8L23 7.1L4.6 21.8L2.2 18.8Z"
          fill={primary}
        />

        {/* Inner gold gable accent chevron */}
        <path
          d="M9.6 19.6L23 9L36.4 19.6"
          stroke={accent}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Left & right structural home walls seated cleanly into the stone ridge */}
        <path
          d="M9.8 20.8H12.8V28.6L9.8 30.2V20.8Z"
          fill={primary}
        />
        <path
          d="M33.2 20.8H36.2V30.2L33.2 29.6V20.8Z"
          fill={primary}
        />

        {/* Centered four-pane craftsman window */}
        <rect x="19.1" y="16.4" width="3.1" height="3.1" rx="0.45" fill={accent} />
        <rect x="23.8" y="16.4" width="3.1" height="3.1" rx="0.45" fill={accent} />
        <rect x="19.1" y="21.1" width="3.1" height="3.1" rx="0.45" fill={accent} />
        <rect x="23.8" y="21.1" width="3.1" height="3.1" rx="0.45" fill={accent} />

        {/* Faceted rock/limestone foundation base ("Rock Town") */}
        <path
          d="M4.2 35.6L11.8 27.6L18.2 32.1L24.6 26.8L31.4 31.6L35.4 28.4L41.8 35.6H4.2Z"
          fill={primary}
        />
        {/* Crisp faceted highlight planes in gold on the rock ridge */}
        <path
          d="M24.6 26.8L29.1 35.6H19.4L24.6 26.8Z"
          fill={accent}
        />
        <path
          d="M11.8 27.6L15.4 35.6H4.2L11.8 27.6Z"
          fill={primary}
        />
        <path
          d="M35.4 28.4L41.8 35.6H32.1L35.4 28.4Z"
          fill={accentMuted}
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`tracking-[-0.04em] ${textColor} ${
            compact ? 'text-[1.14rem]' : 'text-[1.34rem]'
          }`}
          style={{ fontWeight: 740 }}
        >
          Rock Town
        </span>
        <span
          className={`inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.11em] mt-1 ${subColor} ${
            compact ? 'text-[0.61rem]' : 'text-[0.68rem]'
          }`}
        >
          <span
            aria-hidden="true"
            className="inline-block w-2.5 h-[1.5px] rounded-full"
            style={{ backgroundColor: accent }}
          />
          Home Services
        </span>
      </span>
    </span>
  );
}
