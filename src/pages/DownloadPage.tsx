import { useState, type KeyboardEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { DownloadButton } from '@/src/components/DownloadButton';
import { LiveDownloadCounter } from '@/src/components/LiveDownloadCounter';
import { FaqAccordion, type FaqItem } from '@/src/components/FaqAccordion';
import { Reveal } from '@/src/components/MotionPrimitives';
import { TilawatifyLogo } from '@/src/components/TilawatifyLogo';
import {
  TILAWATIFY_COMPATIBILITY,
  TILAWATIFY_FILE_SIZE,
  TILAWATIFY_RELEASE_URL,
  TILAWATIFY_SHA256,
  TILAWATIFY_VERSION,
} from '@/src/constants/download';

const INSTALL_STEPS = [
  {
    id: 'step-1',
    num: '01',
    title: 'Download & save Tilawatify.apk',
    headline: 'Tap Download and confirm “Download anyway”',
    description:
      'Because Tilawatify is distributed directly from our official GitHub release rather than the Play Store, Android browsers such as Chrome show a standard file-type notice for APK files.',
    android7: 'Tap OK when your browser asks if you want to keep Tilawatify.apk.',
    android8: 'Tap “Download anyway” in Chrome, then open the completed file from your notification shade or Downloads folder.',
  },
  {
    id: 'step-2',
    num: '02',
    title: 'Allow install from this source',
    headline: 'Grant temporary permission to your browser or Files app',
    description:
      'Android protects your device by asking you to confirm before installing an app outside the Play Store. You can turn this off right after installing.',
    android7: 'Android 7.0: Settings → Security → toggle “Unknown sources” on, then tap Tilawatify.apk again.',
    android8: 'Android 8.0+: Tap “Settings” on the prompt and enable “Allow from this source” for Chrome or Files.',
  },
  {
    id: 'step-3',
    num: '03',
    title: 'Install, open, and begin',
    headline: 'Complete installation and open Tilawatify',
    description:
      'Tap Install, wait a few seconds for Android to verify the package, and open Tilawatify from your home screen.',
    android7: 'No account is required to begin streaming all 114 Surahs immediately.',
    android8: 'Once installed, you can disable “Allow from this source” anytime without affecting Tilawatify.',
  },
] as const;

const DOWNLOAD_FAQ: FaqItem[] = [
  {
    id: 'unknown-sources',
    question: 'Is it safe to allow “Install from this source”?',
    answer:
      'Yes, when you download directly from the official Tilawatify GitHub release linked on this page. You can verify the exact SHA-256 checksum above before installing and turn the browser permission back off afterward.',
  },
  {
    id: 'browser-warning',
    question: 'Why does Chrome warn that APK files “might be harmful”?',
    answer:
      'Android browsers display that generic warning for every APK downloaded outside the Google Play Store, regardless of the app. Tilawatify contains no trackers or hidden executables.',
  },
  {
    id: 'failed-install',
    question: 'What if the installation fails or says the package is corrupt?',
    answer:
      'Delete the partial file from your Downloads folder, ensure you have at least 100 MB of free space, and download Tilawatify.apk again over a steady connection.',
  },
  {
    id: 'iphone',
    question: 'Is Tilawatify available for iPhone, iPad, or desktop?',
    answer:
      'Tilawatify v1.0.0 is built natively for Android (7.0 and above). There is no iOS or desktop release yet, though you can preview our seven reciters right here in the browser.',
  },
  {
    id: 'updating',
    question: 'How do I update Tilawatify when a new release arrives?',
    answer:
      'Download the latest APK from this page or our GitHub Releases and install it right over your existing Tilawatify app—your saved Hifz progress and favourites stay intact.',
  },
];

export function DownloadPage() {
  const prefersReducedMotion = useReducedMotion();
  const [verificationOpen, setVerificationOpen] = useState(false);
  const [copiedHash, setCopiedHash] = useState(false);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const activeStep = INSTALL_STEPS[activeStepIdx];

  const handleCopySha = async () => {
    try {
      await navigator.clipboard.writeText(TILAWATIFY_SHA256);
      setCopiedHash(true);
      window.setTimeout(() => setCopiedHash(false), 2200);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = TILAWATIFY_SHA256;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopiedHash(true);
        window.setTimeout(() => setCopiedHash(false), 2200);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  const handleStepKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveStepIdx((idx + 1) % INSTALL_STEPS.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveStepIdx((idx - 1 + INSTALL_STEPS.length) % INSTALL_STEPS.length);
    }
  };

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7FB4FF]">
              DIRECT ANDROID RELEASE
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl text-balance">
              Tilawatify for Android.
            </h1>
            <p className="mt-2 font-display text-2xl font-semibold text-[#9DB8E0] sm:text-3xl">
              Your Quran. Anywhere.
            </p>
          </div>
        </Reveal>

        {/* Prominent Live Download Counter Banner above Download Card */}
        <Reveal delay={0.05}>
          <LiveDownloadCounter variant="banner" className="mt-10" />
        </Reveal>

        {/* Prominent Download Card */}
        <Reveal delay={0.1}>
          <section
            aria-label="Download Tilawatify Android APK"
            className="glass-card mt-6 rounded-[22px] p-6 sm:p-10"
          >
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4 sm:gap-5">
                <TilawatifyLogo size={60} className="shrink-0 shadow-[0_0_28px_rgba(57,135,245,0.28)]" />
                <div>
                  <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    Tilawatify v{TILAWATIFY_VERSION}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#9DB8E0]">
                    Version {TILAWATIFY_VERSION} · Latest release · {TILAWATIFY_COMPATIBILITY} ·{' '}
                    <span className="tabular-nums">{TILAWATIFY_FILE_SIZE}</span> / APK
                  </p>
                  <div className="mt-4 space-y-1 text-xs leading-relaxed text-[#8FA4C4]">
                    <p className="flex items-center gap-2 text-[#B6C7DE]">
                      <ShieldCheck className="h-4 w-4 text-[#7FB4FF] shrink-0" aria-hidden="true" />
                      <span>Served directly from Tilawatify’s official GitHub release.</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Smartphone className="h-4 w-4 text-[#7D93B4] shrink-0" aria-hidden="true" />
                      <span>Built for Android phones and tablets — not available for iOS or desktop.</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="shrink-0">
                <DownloadButton variant="primary" className="w-full sm:w-auto">
                  Download Tilawatify v{TILAWATIFY_VERSION} (APK)
                </DownloadButton>
              </div>
            </div>

            {/* Expandable release details & file verification */}
            <div className="mt-8 border-t border-[#9DB8E0]/12 pt-5">
              <button
                type="button"
                aria-expanded={verificationOpen}
                aria-controls="release-verification-panel"
                onClick={() => setVerificationOpen((v) => !v)}
                className="inline-flex items-center gap-2 text-sm font-display font-semibold text-[#8CC0FF] hover:text-white transition-colors cursor-pointer"
              >
                <span>Release details &amp; SHA-256 verification</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 transition-transform duration-200 ${
                    verificationOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {verificationOpen && (
                  <motion.div
                    id="release-verification-panel"
                    initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 rounded-2xl border border-[#9DB8E0]/12 bg-[#0a111f]/75 p-5">
                      <p className="text-sm leading-relaxed text-[#B6C7DE]">
                        Initial public release of Tilawatify for Android (v1.0.0) featuring all 114 Surahs, seven curated Qari voices, Hifz progress tracking, custom playlists, and Midnight Blue interface.
                      </p>

                      <div className="mt-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7D93B4]">
                          SHA-256 Checksum
                        </p>
                        <div className="mt-1.5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-[#9DB8E0]/15 bg-[#0e1729] px-3.5 py-2.5">
                          <code className="break-all font-mono text-xs text-[#DCE5F0]">
                            {TILAWATIFY_SHA256}
                          </code>
                          <button
                            type="button"
                            onClick={handleCopySha}
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#9DB8E0]/20 bg-[#142038] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#3987F5] transition-colors shrink-0 cursor-pointer"
                          >
                            {copiedHash ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Copy SHA-256</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="mt-4">
                        <a
                          href={TILAWATIFY_RELEASE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8CC0FF] hover:text-white transition-colors"
                        >
                          <span>Inspect official release on GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>
        </Reveal>

        {/* Three-step Interactive Installation Guide */}
        <section aria-label="Three-step Android installation guide" className="mt-20">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7FB4FF]">
                INSTALLATION GUIDE
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Installed in three calm steps.
              </h2>
            </div>
          </Reveal>

          <div
            role="tablist"
            aria-label="Installation steps"
            className="mt-8 grid gap-3 sm:grid-cols-3"
          >
            {INSTALL_STEPS.map((step, idx) => {
              const selected = activeStepIdx === idx;
              return (
                <button
                  key={step.id}
                  id={`install-tab-${step.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`install-panel-${step.id}`}
                  onClick={() => setActiveStepIdx(idx)}
                  onKeyDown={(e) => handleStepKeyDown(e, idx)}
                  className={`rounded-2xl border p-5 text-left transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#3987F5]/60 bg-[#3987F5]/14 text-white shadow-[0_12px_32px_-16px_rgba(57,135,245,0.65)]'
                      : 'border-[#9DB8E0]/12 bg-[#101827]/70 text-[#B6C7DE] hover:border-[#9DB8E0]/30 hover:text-white'
                  }`}
                >
                  <p className="font-display text-xs font-bold tracking-[0.16em] text-[#7FB4FF] tabular-nums">
                    STEP {step.num}
                  </p>
                  <p className="mt-1.5 font-display text-base font-bold">{step.title}</p>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              id={`install-panel-${activeStep.id}`}
              role="tabpanel"
              aria-labelledby={`install-tab-${activeStep.id}`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="glass-card mt-4 rounded-[22px] p-6 sm:p-8"
            >
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                {activeStep.headline}
              </h3>
              <p className="mt-2.5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#B6C7DE]">
                {activeStep.description}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#9DB8E0]/12 bg-[#0a111f]/75 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7FB4FF]">
                    Android 8.0 and above
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#DCE5F0]">
                    {activeStep.android8}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#9DB8E0]/12 bg-[#0a111f]/75 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9DB8E0]">
                    Android 7.0 (Nougat)
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#DCE5F0]">
                    {activeStep.android7}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Download FAQ */}
        <section className="mt-20">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Installation questions
            </h2>
          </Reveal>
          <FaqAccordion items={DOWNLOAD_FAQ} className="mt-6" />
        </section>

        {/* Closing Blessing */}
        <section className="mt-20 text-center">
          <Reveal>
            <div className="glass-card rounded-[22px] px-6 py-12 sm:px-10">
              <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
                May every listen bring you a little closer.
              </p>
              <div className="mt-6 flex justify-center">
                <DownloadButton variant="primary">
                  Download Tilawatify v{TILAWATIFY_VERSION} (APK)
                </DownloadButton>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
