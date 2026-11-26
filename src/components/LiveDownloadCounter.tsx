import { useDownloadCounter } from '@/src/context/DownloadCounterContext';

interface LiveDownloadCounterProps {
  variant?: 'banner' | 'compact';
  className?: string;
}

export function LiveDownloadCounter({
  variant = 'compact',
  className = '',
}: LiveDownloadCounterProps) {
  const { count, announcement } = useDownloadCounter();
  const formattedCount = count.toLocaleString();

  if (variant === 'banner') {
    return (
      <div
        className={`glass-card rounded-2xl px-5 py-4 sm:px-6 sm:py-5 ${className}`}
        aria-live="polite"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-lg border border-[#3987F5]/35 bg-[#3987F5]/12 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8CC0FF]">
              <span
                className="h-2 w-2 rounded-full bg-[#3987F5] animate-pulse"
                aria-hidden="true"
              />
              LIVE
            </span>
            <p className="text-sm sm:text-base text-[#DCE5F0]">
              <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white tabular-nums mr-2">
                {formattedCount}
              </span>
              <span className="text-[#B6C7DE]">
                {count === 1
                  ? 'person has downloaded Tilawatify'
                  : 'people have downloaded Tilawatify'}
              </span>
            </p>
          </div>
          <p className="text-xs text-[#8FA4C4]">
            Count follows every download button across the site, independent of release URL updates.
          </p>
        </div>
        <span className="sr-only">{announcement}</span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm text-[#9DB8E0] ${className}`}
      aria-live="polite"
    >
      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7FB4FF]">
        <span
          className="h-1.5 w-1.5 rounded-full bg-[#3987F5] animate-pulse"
          aria-hidden="true"
        />
        Live
      </span>
      <span aria-hidden="true" className="text-[#9DB8E0]/40">
        ·
      </span>
      <span>
        <strong className="font-display font-semibold text-[#DCE5F0] tabular-nums">
          {formattedCount}
        </strong>{' '}
        {count === 1 ? 'person has downloaded Tilawatify' : 'people have downloaded Tilawatify'}
      </span>
      <span className="sr-only">{announcement}</span>
    </div>
  );
}
