import type { KeyboardEvent } from 'react';
import { Loader2, Lock, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useAudio } from '@/src/context/AudioContext';
import { usePro } from '@/src/context/ProContext';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function AudioPlayerBar() {
  const {
    activeTrack,
    isPlaying,
    isLoading,
    isMuted,
    currentTime,
    duration,
    error,
    togglePlayPause,
    toggleMute,
    seekTo,
    closePlayer,
  } = useAudio();
  const { pro, openUpgradeModal } = usePro();
  const prefersReducedMotion = useReducedMotion();

  const progressPercent =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  const handleLockedKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (
      ['ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown', 'Enter', ' '].includes(
        e.key,
      )
    ) {
      e.preventDefault();
      openUpgradeModal(e.currentTarget);
    }
  };

  return (
    <AnimatePresence>
      {activeTrack && (
        <motion.aside
          aria-label="Audio recitation preview player"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed right-0 bottom-0 left-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-5"
        >
          <div className="glass-card mx-auto max-w-[1140px] rounded-2xl border-[#9DB8E0]/20 bg-[#0c1526]/92 px-3.5 py-2.5 sm:px-5 sm:py-3">
            {error && (
              <div
                role="alert"
                className="mb-2 flex items-center justify-between gap-3 rounded-xl border border-amber-400/25 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-200"
              >
                <span>{error}</span>
                <button
                  type="button"
                  onClick={togglePlayPause}
                  className="font-semibold text-white underline underline-offset-2 hover:text-[#8CC0FF] shrink-0 cursor-pointer"
                >
                  Retry
                </button>
              </div>
            )}

            <div className="flex items-center justify-between gap-3 sm:gap-5">
              {/* Left: Reciter portrait + Track info */}
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={activeTrack.reciter.portrait}
                  alt={activeTrack.reciter.name}
                  referrerPolicy="no-referrer"
                  className={
                    activeTrack.reciter.isLogoFallback
                      ? 'h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-xl border border-[#9DB8E0]/15 bg-[#060911] p-1.5 object-contain'
                      : `h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-xl border border-[#9DB8E0]/15 object-cover ${activeTrack.reciter.objectPosition}`
                  }
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate font-display text-sm font-semibold text-white">
                      {activeTrack.surahName}
                    </p>
                    {activeTrack.surahArabic && (
                      <span className="hidden sm:inline text-xs text-[#8FA4C4]">
                        {activeTrack.surahArabic}
                      </span>
                    )}
                  </div>
                  <p className="truncate text-xs text-[#9DB8E0]">
                    {activeTrack.reciter.name}
                    <span className="hidden md:inline text-[#7D93B4]">
                      {' '}
                      · Preview via MP3Quran.net
                    </span>
                  </p>
                </div>
              </div>

              {/* Center: Timeline (hidden on very small mobile screens to stay compact) */}
              <div className="hidden sm:flex flex-1 max-w-md items-center gap-3">
                <span className="w-10 text-right text-xs text-[#9DB8E0] tabular-nums">
                  {formatTime(currentTime)}
                </span>

                {pro ? (
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    step={0.5}
                    value={Math.min(currentTime, duration || 100)}
                    onChange={(e) => seekTo(Number(e.target.value), e.currentTarget)}
                    aria-label="Seek recitation timeline"
                    className="tilawatify-range flex-1"
                    style={{
                      background: `linear-gradient(to right, #3987F5 0%, #3987F5 ${progressPercent}%, rgba(157, 184, 224, 0.2) ${progressPercent}%, rgba(157, 184, 224, 0.2) 100%)`,
                      borderRadius: '9999px',
                      height: '5px',
                    }}
                  />
                ) : (
                  <button
                    type="button"
                    onClick={(e) => openUpgradeModal(e.currentTarget)}
                    onKeyDown={handleLockedKeyDown}
                    aria-label="Timeline seeking is locked for free listening. Activate Tilawatify Pro to scrub or rewind."
                    className="group relative flex flex-1 items-center gap-2 py-2 cursor-pointer text-left"
                  >
                    <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-[#9DB8E0]/20">
                      <div
                        className="h-full rounded-full bg-[#3987F5] transition-[width] duration-150"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-md border border-[#9DB8E0]/20 bg-[#101827] px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#9DB8E0] group-hover:border-[#3987F5]/50 group-hover:text-white transition-colors shrink-0">
                      <Lock className="h-2.5 w-2.5 text-[#3987F5]" aria-hidden="true" />
                      PRO
                    </span>
                  </button>
                )}

                <span className="w-10 text-xs text-[#8FA4C4] tabular-nums">
                  {duration > 0 ? formatTime(duration) : '--:--'}
                </span>
              </div>

              {/* Right: Essential controls */}
              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                {!pro && (
                  <button
                    type="button"
                    onClick={(e) => openUpgradeModal(e.currentTarget)}
                    aria-label="Unlock scrubbing with Tilawatify Pro"
                    className="sm:hidden inline-flex items-center gap-1 rounded-lg border border-[#9DB8E0]/20 bg-[#101827]/90 px-2 py-1.5 text-[10px] font-semibold tracking-wider text-[#9DB8E0] cursor-pointer"
                  >
                    <Lock className="h-3 w-3 text-[#3987F5]" aria-hidden="true" />
                    PRO
                  </button>
                )}

                <button
                  type="button"
                  onClick={togglePlayPause}
                  aria-label={isPlaying ? 'Pause recitation' : 'Play recitation'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#3987F5] text-white hover:bg-[#4993fa] transition-colors cursor-pointer"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : isPlaying ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4 translate-x-[1px]" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#9DB8E0]/15 bg-[#101827]/80 text-[#DCE5F0] hover:border-[#3987F5]/45 hover:text-white transition-colors cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={closePlayer}
                  aria-label="Close audio player"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#9DB8E0]/15 bg-[#101827]/80 text-[#9DB8E0] hover:border-[#9DB8E0]/35 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
