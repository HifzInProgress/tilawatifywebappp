import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Lock, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { usePro } from '@/src/context/ProContext';
import { TilawatifyLogo } from '@/src/components/TilawatifyLogo';

export function UpgradeModal() {
  const { upgradeModalOpen, closeUpgradeModal } = usePro();
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!upgradeModalOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeUpgradeModal();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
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

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [upgradeModalOpen, closeUpgradeModal]);

  return (
    <AnimatePresence>
      {upgradeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={closeUpgradeModal}
            className="fixed inset-0 bg-[#050912]/80 backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="upgrade-modal-title"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card relative z-10 w-full max-w-md rounded-[22px] p-6 sm:p-8"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeUpgradeModal}
              aria-label="Close upgrade dialog"
              className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#9DB8E0]/15 bg-[#0a111f]/70 text-[#9DB8E0] hover:text-white hover:border-[#3987F5]/45 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="mb-5 flex items-center gap-3">
              <TilawatifyLogo size={40} />
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#7FB4FF]">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Tilawatify Pro
              </div>
            </div>

            <h2
              id="upgrade-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              Scrubbing is a Pro superpower.
            </h2>

            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#B6C7DE]">
              Free listening lets the recitation carry you from beginning to end. Tilawatify Pro lets you find a specific ayah, scrub freely, or rewind whenever you need, for{' '}
              <span className="font-semibold text-white">500 per month, audio downloads included</span>.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <Link
                to="/pro"
                onClick={closeUpgradeModal}
                className="glow-button inline-flex flex-1 items-center justify-center rounded-xl bg-[#3987F5] px-5 py-3 text-sm font-display font-semibold text-white hover:bg-[#4993fa] whitespace-nowrap"
              >
                Get Tilawatify Pro
              </Link>
              <button
                type="button"
                onClick={closeUpgradeModal}
                className="inline-flex flex-1 items-center justify-center rounded-xl border border-[#9DB8E0]/20 bg-[#0a111f]/70 px-5 py-3 text-sm font-medium text-[#DCE5F0] hover:border-[#9DB8E0]/40 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Keep listening freely
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
