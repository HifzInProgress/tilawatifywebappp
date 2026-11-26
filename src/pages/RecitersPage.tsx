import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Heart, Loader2, Pause, Play, Search, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { DownloadButton } from '@/src/components/DownloadButton';
import { Reveal } from '@/src/components/MotionPrimitives';
import { TilawatifyLogo } from '@/src/components/TilawatifyLogo';
import { RECITERS, type Reciter, type ReciterStyle } from '@/src/data/reciters';
import { useAudio } from '@/src/context/AudioContext';
import { useSavedVoices } from '@/src/context/SavedVoicesContext';

type FilterOption = 'All voices' | ReciterStyle | 'Saved voices';

const FILTER_OPTIONS: FilterOption[] = [
  'All voices',
  'Melodic',
  'Reflective',
  'Powerful',
  'Saved voices',
];

export function RecitersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All voices');
  const [query, setQuery] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const { activeTrack, isPlaying, isLoading, playTrack } = useAudio();
  const { savedIds, isSaved, toggleSave, announcement } = useSavedVoices();

  const selectedReciterId = searchParams.get('reciter');
  const selectedReciter: Reciter | null = useMemo(
    () => RECITERS.find((r) => r.id === selectedReciterId) ?? null,
    [selectedReciterId],
  );

  const modalRef = useRef<HTMLDivElement | null>(null);
  const modalCloseRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const openModal = (reciterId: string, triggerEl?: HTMLElement | null) => {
    if (triggerEl) {
      lastTriggerRef.current = triggerEl;
    }
    const next = new URLSearchParams(searchParams);
    next.set('reciter', reciterId);
    setSearchParams(next, { replace: false });
  };

  const closeModal = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('reciter');
    setSearchParams(next, { replace: false });
    const target = lastTriggerRef.current;
    lastTriggerRef.current = null;
    if (target && typeof target.focus === 'function') {
      requestAnimationFrame(() => target.focus());
    }
  };

  useEffect(() => {
    if (!selectedReciter) return;
    modalCloseRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const filteredReciters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RECITERS.filter((r) => {
      if (activeFilter === 'Saved voices' && !savedIds.includes(r.id)) return false;
      if (
        activeFilter !== 'All voices' &&
        activeFilter !== 'Saved voices' &&
        r.style !== activeFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.country.toLowerCase().includes(q) ||
        r.style.toLowerCase().includes(q)
      );
    });
  }, [activeFilter, query, savedIds]);

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7FB4FF]">
              SEVEN VOICES · ONE COMPLETE QURAN
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl text-balance">
              The voices of Tilawatify.
            </h1>
            <p className="mt-2 font-display text-2xl font-semibold text-[#9DB8E0] sm:text-3xl">
              A connection that stays.
            </p>
          </div>
        </Reveal>

        {/* Toolbar: filter tabs & search */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter reciters by voice style"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#9DB8E0]/12 bg-[#101827]/75 p-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const selected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveFilter(option)}
                  className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#3987F5] text-white shadow-[0_6px_18px_-6px_rgba(57,135,245,0.7)]'
                      : 'text-[#B6C7DE] hover:text-white'
                  }`}
                >
                  {option}
                  {option === 'Saved voices' && savedIds.length > 0 && (
                    <span className="ml-1.5 text-[11px] opacity-85 tabular-nums">
                      ({savedIds.length})
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7D93B4]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search reciter or country..."
              aria-label="Search reciters"
              className="w-full rounded-xl border border-[#9DB8E0]/20 bg-[#101827]/80 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-[#7D93B4] focus:border-[#3987F5] focus:outline-none"
            />
          </div>
        </div>

        {/* Live status count & saved-voice announcements */}
        <div className="mt-4 flex items-center justify-between text-xs text-[#8FA4C4]">
          <p aria-live="polite">
            Showing <strong className="text-[#DCE5F0] tabular-nums">{filteredReciters.length}</strong>{' '}
            {filteredReciters.length === 1 ? 'reciter' : 'reciters'}
          </p>
          <p className="sr-only" aria-live="polite">
            {announcement}
          </p>
        </div>

        {/* Grid or Empty State */}
        {filteredReciters.length === 0 ? (
          <div className="glass-card mt-8 rounded-[22px] p-10 text-center">
            <h2 className="font-display text-xl font-bold text-white">
              No reciters match this view
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#9DB8E0]">
              {activeFilter === 'Saved voices'
                ? 'Tap the heart on any reciter card to save your favourite voices for quick listening.'
                : 'Try clearing your search or switching back to All voices.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All voices');
                setQuery('');
              }}
              className="mt-5 rounded-xl border border-[#3987F5]/45 bg-[#3987F5]/15 px-5 py-2.5 text-sm font-display font-semibold text-white hover:bg-[#3987F5]/25 transition-colors cursor-pointer"
            >
              Show all voices
            </button>
          </div>
        ) : (
          <motion.div
            layout={!prefersReducedMotion}
            className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-3"
          >
            <AnimatePresence>
              {filteredReciters.map((reciter) => {
                const saved = isSaved(reciter.id);
                const isCurrent = activeTrack?.reciter.id === reciter.id;
                const currentPlaying = isCurrent && isPlaying;
                const currentLoading = isCurrent && isLoading;

                return (
                  <motion.article
                    key={reciter.id}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
                    className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-[18px] sm:rounded-[22px]"
                  >
                    <div className="relative aspect-square sm:aspect-[4/3] overflow-hidden bg-[#0a111f]">
                      {reciter.isLogoFallback ? (
                        <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_45%,rgba(57,135,245,0.16),#070d1a_75%)] p-5">
                          <img
                            src={reciter.portrait}
                            alt={`Tilawatify logo for ${reciter.name}`}
                            className="h-28 w-28 sm:h-36 sm:w-36 object-contain transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      ) : (
                        <img
                          src={reciter.portrait}
                          alt={`Portrait of ${reciter.name}`}
                          referrerPolicy="no-referrer"
                          className={`h-full w-full object-cover ${reciter.objectPosition} grayscale transition-[filter,transform] duration-500 group-hover:scale-[1.03] group-hover:grayscale-0`}
                        />
                      )}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0d1628] via-transparent to-transparent"
                      />

                      {/* Heart / Save button */}
                      <button
                        type="button"
                        onClick={() => toggleSave(reciter.id, reciter.name)}
                        aria-pressed={saved}
                        aria-label={
                          saved
                            ? `Remove ${reciter.name} from saved voices`
                            : `Save ${reciter.name} to saved voices`
                        }
                        className={`absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border backdrop-blur-md transition-transform active:scale-90 cursor-pointer ${
                          saved
                            ? 'border-rose-400/50 bg-rose-500/25 text-rose-200'
                            : 'border-white/15 bg-[#0a111f]/65 text-[#DCE5F0] hover:border-white/35 hover:text-white'
                        }`}
                      >
                        <Heart
                          className={`h-4 w-4 ${saved ? 'fill-current' : ''}`}
                          aria-hidden="true"
                        />
                      </button>

                      {/* Large Play button */}
                      <button
                        type="button"
                        onClick={() =>
                          playTrack({
                            reciter,
                            surahNumber: '001',
                            surahName: 'Al-Fatihah',
                            surahArabic: 'الفاتحة',
                          })
                        }
                        aria-label={
                          currentPlaying
                            ? `Pause recitation by ${reciter.name}`
                            : `Play Al-Fatihah preview by ${reciter.name}`
                        }
                        className="glow-button absolute right-2.5 bottom-2.5 sm:right-3.5 sm:bottom-3.5 inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-[#3987F5] text-white hover:bg-[#4993fa] cursor-pointer"
                      >
                        {currentLoading ? (
                          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        ) : currentPlaying ? (
                          <Pause className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <Play className="h-5 w-5 translate-x-[1px]" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-6">
                      <div>
                        <p className="text-[11px] sm:text-xs font-medium text-[#7FB4FF]">
                          {reciter.surahCount} Surahs · {reciter.country} · {reciter.style}
                        </p>
                        <h2 className="mt-1 font-display text-sm sm:text-xl font-bold text-white leading-snug">
                          {reciter.name}
                        </h2>
                        <p className="mt-2 hidden sm:block text-sm leading-relaxed text-[#9DB8E0]">
                          {reciter.bio}
                        </p>
                      </div>

                      <div className="mt-3 sm:mt-5 pt-2.5 sm:pt-4 border-t border-[#9DB8E0]/10 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={(e) => openModal(reciter.id, e.currentTarget)}
                          className="text-xs sm:text-sm font-display font-semibold text-[#8CC0FF] hover:text-white transition-colors cursor-pointer"
                        >
                          Details &amp; previews
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Footer note */}
        <Reveal delay={0.1}>
          <div className="mt-16 rounded-2xl border border-[#9DB8E0]/12 bg-[#0c1424]/75 p-6 text-center sm:p-8">
            <div className="mb-4 flex justify-center">
              <TilawatifyLogo size={38} />
            </div>
            <p className="font-display text-base sm:text-lg font-semibold text-white">
              One complete Quran, seven extraordinary ways to connect.
            </p>
            <p className="mt-2 text-sm text-[#9DB8E0]">
              Every reciter is included free in the Tilawatify Android app. Web previews stream directly from MP3Quran.net.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Focus-trapped Reciter Detail Modal */}
      <AnimatePresence>
        {selectedReciter && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={closeModal}
              className="fixed inset-0 bg-[#050912]/80 backdrop-blur-md"
              aria-hidden="true"
            />

            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="reciter-modal-title"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[22px] p-5 sm:p-8"
            >
              <button
                ref={modalCloseRef}
                type="button"
                onClick={closeModal}
                aria-label="Close reciter details"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#9DB8E0]/20 bg-[#0a111f]/80 text-[#9DB8E0] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="grid gap-6 sm:grid-cols-12 sm:items-start">
                <div className="sm:col-span-5">
                  {selectedReciter.isLogoFallback ? (
                    <div className="flex aspect-square w-full items-center justify-center rounded-2xl border border-[#9DB8E0]/15 bg-[radial-gradient(circle_at_50%_45%,rgba(57,135,245,0.16),#070d1a_75%)] p-6">
                      <img
                        src={selectedReciter.portrait}
                        alt={`Tilawatify logo for ${selectedReciter.name}`}
                        className="h-36 w-36 object-contain"
                      />
                    </div>
                  ) : (
                    <img
                      src={selectedReciter.portrait}
                      alt={`Portrait of ${selectedReciter.name}`}
                      referrerPolicy="no-referrer"
                      className={`aspect-square w-full rounded-2xl object-cover ${selectedReciter.objectPosition} border border-[#9DB8E0]/15`}
                    />
                  )}
                </div>

                <div className="sm:col-span-7 pr-6 sm:pr-8">
                  <p className="text-xs font-medium text-[#7FB4FF]">
                    {selectedReciter.surahCount} Surahs · {selectedReciter.country} ·{' '}
                    {selectedReciter.style}
                  </p>
                  <h2
                    id="reciter-modal-title"
                    className="mt-1.5 font-display text-2xl font-bold text-white"
                  >
                    {selectedReciter.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#B6C7DE]">
                    {selectedReciter.bio}
                  </p>

                  <div className="mt-5 space-y-2.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7D93B4]">
                      Audio previews via MP3Quran.net
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {[
                        { num: '001', name: 'Al-Fatihah', arabic: 'الفاتحة' },
                        { num: '112', name: 'Al-Ikhlas', arabic: 'الإخلاص' },
                      ].map((surah) => {
                        const isTrack =
                          activeTrack?.reciter.id === selectedReciter.id &&
                          activeTrack?.surahNumber === surah.num;
                        const playingThis = isTrack && isPlaying;
                        const loadingThis = isTrack && isLoading;

                        return (
                          <button
                            key={surah.num}
                            type="button"
                            onClick={() =>
                              playTrack({
                                reciter: selectedReciter,
                                surahNumber: surah.num,
                                surahName: surah.name,
                                surahArabic: surah.arabic,
                              })
                            }
                            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-display font-semibold transition-colors cursor-pointer ${
                              playingThis
                                ? 'border-[#3987F5] bg-[#3987F5] text-white'
                                : 'border-[#9DB8E0]/20 bg-[#0a111f]/80 text-[#DCE5F0] hover:border-[#3987F5]/55 hover:text-white'
                            }`}
                          >
                            {loadingThis ? (
                              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            ) : playingThis ? (
                              <Pause className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <Play className="h-4 w-4" aria-hidden="true" />
                            )}
                            <span>{surah.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#9DB8E0]/12 pt-5">
                    <button
                      type="button"
                      onClick={() => toggleSave(selectedReciter.id, selectedReciter.name)}
                      aria-pressed={isSaved(selectedReciter.id)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                        isSaved(selectedReciter.id)
                          ? 'border-rose-400/45 bg-rose-500/15 text-rose-200'
                          : 'border-[#9DB8E0]/20 bg-[#0a111f]/75 text-[#DCE5F0] hover:text-white'
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${isSaved(selectedReciter.id) ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{isSaved(selectedReciter.id) ? 'Saved' : 'Save voice'}</span>
                    </button>

                    <DownloadButton variant="primary">Download App</DownloadButton>
                  </div>

                  <p className="mt-3 text-xs text-[#8FA4C4]">
                    All 114 Surahs in the app · Free on Android
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
