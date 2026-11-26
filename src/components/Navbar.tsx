import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TilawatifyLogo } from '@/src/components/TilawatifyLogo';
import { DownloadButton } from '@/src/components/DownloadButton';
import { usePro } from '@/src/context/ProContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/features', label: 'Features', end: false },
  { to: '/reciters', label: 'Reciters', end: false },
  { to: '/pro', label: 'Tilawatify Pro', end: false },
  { to: '/download', label: 'Install Guide', end: false },
];

export function Navbar() {
  const { pro } = usePro();
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileOpen(false);
        triggerRef.current?.focus();
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-30 border-b border-[#9DB8E0]/12 bg-[#0a111f]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand lockup */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-lg py-1 pr-1 text-white focus-visible:outline-2 focus-visible:outline-[#3987F5]"
          >
            <TilawatifyLogo size={32} />
            <span className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
              Tilawatify.
            </span>
          </Link>

          {pro && (
            <Link
              to="/pro"
              aria-label="Tilawatify Pro active"
              className="inline-flex items-center rounded-md border border-amber-300/35 bg-gradient-to-r from-amber-400/20 via-[#3987F5]/20 to-amber-300/15 px-2 py-0.5 font-display text-[10px] font-bold tracking-[0.14em] text-amber-200 whitespace-nowrap shrink-0"
            >
              PRO
            </Link>
          )}
        </div>

        {/* Desktop navigation (>= 850px) */}
        <nav aria-label="Primary navigation" className="hidden min-[850px]:flex items-center gap-6 lg:gap-7">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-white' : 'text-[#9DB8E0] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <span className="inline-flex items-center gap-1.5">
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#3987F5] shadow-[0_0_8px_rgba(57,135,245,0.95)]"
                    />
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden min-[440px]:block">
            <DownloadButton variant="nav">Download App</DownloadButton>
          </div>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-sheet"
            className="min-[850px]:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#9DB8E0]/20 bg-[#101827]/85 text-[#DCE5F0] hover:border-[#3987F5]/50 hover:text-white transition-colors cursor-pointer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile animated navigation sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 min-[850px]:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => {
                setMobileOpen(false);
                triggerRef.current?.focus();
              }}
              className="fixed inset-0 bg-[#050912]/80 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.div
              id="mobile-navigation-sheet"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 mx-3 mt-3 rounded-2xl border border-[#9DB8E0]/15 bg-[#0e1729]/96 p-5 shadow-2xl backdrop-blur-xl"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[#9DB8E0]/12 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <TilawatifyLogo size={28} />
                  <span className="font-display text-base font-bold text-white">Tilawatify.</span>
                  {pro && (
                    <span className="inline-flex items-center rounded-md border border-amber-300/35 bg-gradient-to-r from-amber-400/20 to-[#3987F5]/20 px-2 py-0.5 font-display text-[10px] font-bold tracking-[0.14em] text-amber-200">
                      PRO
                    </span>
                  )}
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    triggerRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#9DB8E0]/15 bg-[#101827] text-[#9DB8E0] hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile links" className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#3987F5]/14 text-white border border-[#3987F5]/30'
                          : 'text-[#B6C7DE] hover:bg-[#162238]/65 hover:text-white'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full bg-[#3987F5] shadow-[0_0_8px_rgba(57,135,245,0.95)]"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-4 pt-4 border-t border-[#9DB8E0]/12">
                <DownloadButton variant="primary" className="w-full">
                  Download App
                </DownloadButton>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
