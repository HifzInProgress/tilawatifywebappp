import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { AtmosphericBackdrop } from '@/src/components/AtmosphericBackdrop';
import { Navbar } from '@/src/components/Navbar';
import { Footer } from '@/src/components/Footer';
import { AudioPlayerBar } from '@/src/components/AudioPlayerBar';
import { UpgradeModal } from '@/src/components/UpgradeModal';
import { useAudio } from '@/src/context/AudioContext';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Tilawatify — Your Complete Quran Companion',
  '/features': 'Features — Tilawatify',
  '/reciters': 'Reciters — Tilawatify',
  '/pro': 'Tilawatify Pro — Tilawatify',
  '/download': 'Install Guide & Download — Tilawatify',
};

export function Layout() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const { activeTrack } = useAudio();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title =
      ROUTE_TITLES[location.pathname] ?? 'Tilawatify — Your Complete Quran Companion';
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col bg-[#0a111f] text-[#DCE5F0]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#3987F5] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <AtmosphericBackdrop />
        <Navbar />

        <div className={`relative z-10 flex-1 ${activeTrack ? 'pb-24' : ''}`}>
          <AnimatePresence mode="wait">
            <motion.main
              id="main-content"
              key={location.pathname}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.24,
                ease: [0.16, 1, 0.3, 1],
              }}
              tabIndex={-1}
              className="outline-none"
            >
              <Outlet />
            </motion.main>
          </AnimatePresence>
        </div>

        <Footer />
        <AudioPlayerBar />
        <UpgradeModal />
      </div>
    </MotionConfig>
  );
}
