import { useState, type FormEvent } from 'react';
import { Check, Copy, Crown, Minus, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { DownloadButton } from '@/src/components/DownloadButton';
import { FaqAccordion, type FaqItem } from '@/src/components/FaqAccordion';
import { Reveal } from '@/src/components/MotionPrimitives';
import { TilawatifyLogo } from '@/src/components/TilawatifyLogo';
import { usePro } from '@/src/context/ProContext';

interface ComparisonRow {
  feature: string;
  free: string | boolean;
  pro: string | boolean;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  { feature: 'Full 114-Surah streaming', free: true, pro: true },
  { feature: 'All 7 featured reciters', free: true, pro: true },
  { feature: 'Hifz progress tracker', free: true, pro: true },
  { feature: 'Favourites', free: true, pro: true },
  { feature: 'Playlists', free: 'Standard', pro: 'Unlimited' },
  { feature: 'Offline Surah audio downloads', free: false, pro: true },
  { feature: 'Ad-free listening', free: false, pro: true },
  { feature: 'Manual seeking, rewind & scrub', free: false, pro: true },
];

const PRO_FAQ: FaqItem[] = [
  {
    id: 'need-pro',
    question: 'Do I need Tilawatify Pro to listen to the Quran?',
    answer:
      'No. All 114 Surahs, all seven reciters, Hifz tracking, and favourites remain free in the Tilawatify Android app. Pro is an optional tier for listeners who want offline downloads, unlimited playlists, and manual scrubbing.',
  },
  {
    id: 'how-unlock',
    question: 'How do I unlock Tilawatify Pro?',
    answer:
      'Tap View Pro Plan above to see the monthly rate or apply a valid code directly on this device. Inside the Android app, Pro lives under Profile → Tilawatify Pro.',
  },
  {
    id: 'discount-code',
    question: 'How does the 10 percent off code work?',
    answer:
      'Entering Tilawatify10 in the redeem code field applies 10% off right away, adjusting the plan from 500 per month to 450 per month and saving that discount across reloads.',
  },
  {
    id: 'downloads-without-pro',
    question: 'Can I download Surahs for offline playback without Pro?',
    answer:
      'Streaming requires an active internet connection on the free tier. Offline Surah audio downloads are included with Tilawatify Pro.',
  },
];

function CellValue({ value, highlight = false }: { value: string | boolean; highlight?: boolean }) {
  if (typeof value === 'string') {
    return (
      <span className={`text-xs sm:text-sm font-semibold ${highlight ? 'text-[#8CC0FF]' : 'text-[#B6C7DE]'}`}>
        {value}
      </span>
    );
  }
  if (value) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#3987F5]/18 text-[#7FB4FF]">
        <Check className="h-3.5 w-3.5" aria-label="Included" />
      </span>
    );
  }
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.04] text-[#6E82A1]">
      <Minus className="h-3.5 w-3.5" aria-label="Not included" />
    </span>
  );
}

export function ProPage() {
  const { pro, discount, monthlyPrice, applyCode } = usePro();
  const prefersReducedMotion = useReducedMotion();

  const [planRevealed, setPlanRevealed] = useState(false);
  const [showInAppHint, setShowInAppHint] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [feedback, setFeedback] = useState<{ kind: 'error' | 'success'; message: string } | null>(
    null,
  );
  const [shakeKey, setShakeKey] = useState(0);
  const [copiedDiscount, setCopiedDiscount] = useState(false);

  const scrollToRedeem = () => {
    const el = document.getElementById('pro-redeem-section');
    el?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const handleSubmitCode = (e: FormEvent) => {
    e.preventDefault();
    const res = applyCode(codeInput);
    if (res.ok) {
      setFeedback({ kind: 'success', message: res.message });
      setCodeInput('');
    } else {
      setFeedback({ kind: 'error', message: res.message });
      setShakeKey((k) => k + 1);
    }
  };

  const handleCopyDiscount = async () => {
    try {
      await navigator.clipboard.writeText('Tilawatify10');
      setCopiedDiscount(true);
      window.setTimeout(() => setCopiedDiscount(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = 'Tilawatify10';
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopiedDiscount(true);
        window.setTimeout(() => setCopiedDiscount(false), 2000);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7FB4FF]">
              OPTIONAL COMPANION TIER
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl text-balance">
              Tilawatify Pro.
            </h1>
            <p className="mt-2 font-display text-2xl font-semibold text-[#9DB8E0] sm:text-3xl">
              A little more possibility.
            </p>
          </div>
        </Reveal>

        {/* Free vs Pro Comparison Table */}
        <section aria-label="Free versus Tilawatify Pro comparison" className="mt-12">
          <Reveal>
            <div className="glass-card overflow-hidden rounded-[22px]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#9DB8E0]/12 bg-[#0c1424]/70">
                      <th scope="col" className="px-5 py-5 sm:px-7 font-display text-sm font-semibold text-[#9DB8E0]">
                        Experience
                      </th>
                      <th scope="col" className="px-5 py-5 sm:px-7 text-center font-display text-base font-bold text-white">
                        Free
                      </th>
                      <th scope="col" className="px-5 py-5 sm:px-7 text-center font-display text-base font-bold text-[#8CC0FF]">
                        Tilawatify Pro
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#9DB8E0]/10">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.feature} className="hover:bg-white/[0.015] transition-colors">
                        <td className="px-5 py-4 sm:px-7 text-sm text-[#DCE5F0]">
                          {row.feature}
                        </td>
                        <td className="px-5 py-4 sm:px-7 text-center">
                          <CellValue value={row.free} />
                        </td>
                        <td className="px-5 py-4 sm:px-7 text-center">
                          <CellValue value={row.pro} highlight />
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-[#0b1322]/75">
                      <td className="px-5 py-5 sm:px-7 text-xs text-[#8FA4C4]">
                        Codes apply instantly on this device.
                      </td>
                      <td className="px-5 py-5 sm:px-7 text-center">
                        <DownloadButton variant="secondary">Download App</DownloadButton>
                      </td>
                      <td className="px-5 py-5 sm:px-7 text-center">
                        <button
                          type="button"
                          onClick={scrollToRedeem}
                          className="glow-button inline-flex items-center justify-center rounded-xl bg-[#3987F5] px-5 py-3 text-sm font-display font-semibold text-white hover:bg-[#4993fa] whitespace-nowrap cursor-pointer"
                        >
                          Get Tilawatify Pro
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Redeem & Pro Plan Section */}
        <section
          id="pro-redeem-section"
          className="relative mt-24 scroll-mt-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 -top-10 bottom-0 -z-0"
            style={{
              background:
                'radial-gradient(ellipse 60% 55% at 75% 45%, rgba(57, 135, 245, 0.14), transparent 70%)',
            }}
          />

          <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Invitation & 3-step walkthrough */}
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7FB4FF]">
                  SIMPLE ACTIVATION
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                  Your invitation to something more.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9DB8E0]">
                  No card details are collected on this website. Preview the plan or apply a code right here, or manage Pro inside the Android app.
                </p>

                <ol className="mt-8 space-y-4">
                  {[
                    {
                      step: '01.',
                      title: 'Open Profile',
                      desc: 'Launch Tilawatify on Android and navigate to the Profile tab.',
                    },
                    {
                      step: '02.',
                      title: 'Discover Tilawatify Pro',
                      desc: 'View Pro benefits including offline audio downloads and ayah scrubbing.',
                    },
                    {
                      step: '03.',
                      title: 'Redeem. Reconnect.',
                      desc: 'Enter your code or subscribe inside the app to unlock Pro smoothly.',
                    },
                  ].map((item) => (
                    <li
                      key={item.step}
                      className="rounded-2xl border border-[#9DB8E0]/12 bg-[#101827]/70 p-4"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-xs font-bold text-[#7FB4FF]">
                          {item.step}
                        </span>
                        <div>
                          <p className="font-display text-sm font-semibold text-white">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#9DB8E0]">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>

            {/* Right: Teaser -> Pro Plan -> Unlocked Success */}
            <div className="lg:col-span-7">
              {pro ? (
                /* Active Pro Unlocked State */
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-card rounded-[22px] border-[#3987F5]/45 p-7 sm:p-10"
                >
                  <div className="flex items-center gap-3.5">
                    <TilawatifyLogo size={44} />
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/35 bg-gradient-to-r from-amber-400/20 to-[#3987F5]/20 px-2.5 py-1 font-display text-xs font-bold tracking-[0.14em] text-amber-200">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      PRO ACTIVE
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
                    Welcome to Tilawatify Pro.
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#B6C7DE]">
                    Tilawatify Pro is unlocked on this device. Manual audio seeking, scrubbing, and rewind are now active across all recitation previews on the website.
                  </p>

                  <ul className="mt-6 space-y-2.5 text-sm text-[#DCE5F0]">
                    {[
                      'Manual seeking, rewind & scrubbing enabled',
                      'Offline Surah audio downloads (in Android app)',
                      'Unlimited playlists (in Android app)',
                      'Ad-free listening experience',
                    ].map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 text-[#7FB4FF] shrink-0" aria-hidden="true" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 border-t border-[#9DB8E0]/12 pt-5 text-xs text-[#8FA4C4]">
                    Inside the Android app, Pro settings live under Profile → Tilawatify Pro.
                  </div>
                </motion.div>
              ) : !planRevealed ? (
                /* Default Teaser Card ONLY — no price, no code, no input */
                <div className="glass-card rounded-[22px] p-7 sm:p-10">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#3987F5]/35 bg-[#3987F5]/14 text-[#8CC0FF]">
                      <Crown className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <TilawatifyLogo size={40} />
                  </div>

                  <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7FB4FF]">
                    Tilawatify Pro
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Your Quran. Without limits.
                  </h3>
                  <p className="mt-3 max-w-md text-sm sm:text-base leading-relaxed text-[#9DB8E0]">
                    Unlock offline Surah downloads, unlimited playlists, uninterrupted listening, and precise ayah scrubbing when you are ready.
                  </p>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => setPlanRevealed(true)}
                      className="glow-button inline-flex items-center justify-center rounded-xl bg-[#3987F5] px-6 py-3.5 text-sm sm:text-[15px] font-display font-semibold text-white hover:bg-[#4993fa] cursor-pointer"
                    >
                      View Pro Plan
                    </button>
                  </div>
                </div>
              ) : (
                /* Revealed Pro Plan Card in exact required order */
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-card rounded-[22px] p-7 sm:p-10"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-[#9DB8E0]/12 pb-5">
                    <div className="flex items-center gap-3">
                      <TilawatifyLogo size={38} />
                      <div>
                        <p className="font-display text-base font-bold text-white">
                          Tilawatify Pro
                        </p>
                        <p className="text-xs text-[#8FA4C4]">Your Quran. Without limits.</p>
                      </div>
                    </div>
                    <Crown className="h-5 w-5 text-[#7FB4FF]" aria-hidden="true" />
                  </div>

                  {/* 1. Price */}
                  <div className="mt-6">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <p className="font-display text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                        {monthlyPrice} per month
                      </p>
                      {discount > 0 && (
                        <>
                          <span className="text-base text-[#7D93B4] line-through tabular-nums">
                            500 per month
                          </span>
                          <span className="rounded-lg border border-emerald-400/30 bg-emerald-500/12 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                            10% off applied
                          </span>
                        </>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#8CC0FF]">
                      Audio downloads included.
                    </p>
                  </div>

                  {/* 2. Benefits */}
                  <ul className="mt-6 space-y-2.5 text-sm text-[#DCE5F0]">
                    {[
                      'Offline Surah audio downloads',
                      'Unlimited playlists',
                      'Ad-free listening',
                      'Manual seeking, rewind & scrubbing',
                    ].map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 text-[#3987F5] shrink-0" aria-hidden="true" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* 3. Primary Button */}
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setShowInAppHint((v) => !v)}
                      aria-expanded={showInAppHint}
                      className="glow-button w-full rounded-xl bg-[#3987F5] px-6 py-3.5 text-sm sm:text-[15px] font-display font-semibold text-white hover:bg-[#4993fa] cursor-pointer"
                    >
                      Get Pro — {monthlyPrice} per month
                    </button>
                    {showInAppHint && (
                      <p className="mt-3 rounded-xl border border-[#3987F5]/30 bg-[#3987F5]/10 px-4 py-3 text-xs leading-relaxed text-[#DCE5F0]">
                        Subscriptions are completed inside the Tilawatify Android app under Profile → Tilawatify Pro. No checkout or card details are collected on this website.
                      </p>
                    )}
                  </div>

                  {/* 4. Divider */}
                  <div className="my-6 flex items-center gap-3">
                    <span className="h-px flex-1 bg-[#9DB8E0]/14" aria-hidden="true" />
                    <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#7D93B4]">
                      or redeem code
                    </span>
                    <span className="h-px flex-1 bg-[#9DB8E0]/14" aria-hidden="true" />
                  </div>

                  {/* 5. Redeem Code Input */}
                  <form onSubmit={handleSubmitCode} noValidate>
                    <label
                      htmlFor="pro-redeem-input"
                      className="block text-xs font-medium text-[#9DB8E0]"
                    >
                      Enter code
                    </label>
                    <div
                      key={shakeKey}
                      className={`mt-1.5 flex flex-col gap-2.5 sm:flex-row ${
                        feedback?.kind === 'error' ? 'animate-shake' : ''
                      }`}
                    >
                      <input
                        id="pro-redeem-input"
                        type="text"
                        value={codeInput}
                        onChange={(e) => {
                          setCodeInput(e.target.value);
                          if (feedback) setFeedback(null);
                        }}
                        placeholder="Enter your code"
                        aria-invalid={feedback?.kind === 'error'}
                        aria-describedby={feedback ? 'pro-code-feedback' : undefined}
                        className="flex-1 rounded-xl border border-[#9DB8E0]/20 bg-[#0a111f]/85 px-4 py-3 text-sm text-white placeholder:text-[#7D93B4] focus:border-[#3987F5] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-xl border border-[#3987F5]/45 bg-[#3987F5]/18 px-5 py-3 text-sm font-display font-semibold text-white hover:bg-[#3987F5]/30 transition-colors cursor-pointer shrink-0"
                      >
                        Apply
                      </button>
                    </div>

                    {feedback && (
                      <p
                        id="pro-code-feedback"
                        role={feedback.kind === 'error' ? 'alert' : 'status'}
                        className={`mt-2.5 text-xs font-medium ${
                          feedback.kind === 'error' ? 'text-rose-300' : 'text-emerald-300'
                        }`}
                      >
                        {feedback.message}
                      </p>
                    )}
                  </form>

                  {/* 6. Visible discount ticket */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-[#3987F5]/40 bg-[#0a111f]/75 px-4 py-3.5">
                    <div>
                      <p className="text-xs text-[#9DB8E0]">Redeem code for 10 percent off</p>
                      <p className="mt-0.5 font-display text-base font-bold tracking-wide text-white">
                        Tilawatify10
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyDiscount}
                      aria-label="Copy discount code Tilawatify10"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#9DB8E0]/20 bg-[#101827] px-3.5 py-2 text-xs font-semibold text-[#DCE5F0] hover:border-[#3987F5]/55 hover:text-white transition-colors cursor-pointer"
                    >
                      {copiedDiscount ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* 7. Fine print */}
                  <p className="mt-5 text-xs leading-relaxed text-[#7D93B4]">
                    Codes apply on this device. In the app, Pro lives under Profile → Tilawatify Pro.
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </section>

        {/* Pro FAQ */}
        <section className="mt-24">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Questions about Tilawatify Pro
            </h2>
          </Reveal>
          <FaqAccordion items={PRO_FAQ} className="mt-6" />
        </section>
      </div>
    </div>
  );
}
