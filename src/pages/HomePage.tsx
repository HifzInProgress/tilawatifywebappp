import { Link } from 'react-router-dom';
import { ArrowRight, Headphones, Loader2, Pause, Play } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { DownloadButton } from '@/src/components/DownloadButton';
import { LiveDownloadCounter } from '@/src/components/LiveDownloadCounter';
import { PhoneShowcase } from '@/src/components/PhoneShowcase';
import { TilawatifyLogo } from '@/src/components/TilawatifyLogo';
import { Reveal } from '@/src/components/MotionPrimitives';
import { HERO_BANNER_IMAGE, RECITERS, TOP_QARI_IDS } from '@/src/data/reciters';
import { useAudio } from '@/src/context/AudioContext';

const MARQUEE_ITEMS = [
  'Mishary Rashid Alafasy',
  '114 Surahs. Endless connection.',
  'Abdul Rahman Al-Sudais',
  'Your Hifz journey',
  'Maher Al-Muaiqly',
  'Instant streaming',
  'Yasser Al-Dossari',
  'Saad Al-Ghamdi',
  'Hani Ar-Rifai',
  'Abdul Basit',
];

export function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const { activeTrack, isPlaying, isLoading, playTrack } = useAudio();

  const topQaris = TOP_QARI_IDS.map((id) => RECITERS.find((r) => r.id === id)!).filter(Boolean);

  return (
    <div>
      {/* 1. Hero Split Layout */}
      <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
        {/* Low-opacity atmospheric arch backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={HERO_BANNER_IMAGE}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-[0.15]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 60% at 68% 42%, rgba(57, 135, 245, 0.16), transparent 65%), linear-gradient(180deg, rgba(10,17,31,0.55) 0%, rgba(10,17,31,0.92) 78%, #0a111f 100%)',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Hero Copy */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-center lg:col-span-7 lg:text-left"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7FB4FF]">
                YOUR QURAN. YOUR PEACE.
              </p>

              <div className="mt-5 flex flex-col items-center gap-3 lg:items-start">
                <div className="inline-flex items-center gap-3.5">
                  <TilawatifyLogo size={52} className="shrink-0 shadow-[0_0_28px_rgba(57,135,245,0.35)]" />
                  <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]">
                    Tilawatify.
                  </h1>
                </div>
                <p className="font-display text-2xl font-semibold tracking-tight text-[#DCE5F0] sm:text-3xl lg:text-[2.1rem] text-balance">
                  Your Complete Quran Companion.
                </p>
              </div>

              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#9DB8E0] sm:text-lg lg:mx-0">
                Beautiful recitations. Meaningful progress. A deeper connection with the Quran, every single day.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
                <DownloadButton variant="primary">Download App</DownloadButton>
                <Link
                  to="/features"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#9DB8E0]/25 bg-[#101827]/75 px-5 py-3.5 text-sm sm:text-[15px] font-display font-semibold text-[#DCE5F0] hover:border-[#3987F5]/55 hover:bg-[#162238] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Explore features</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-8 hidden lg:flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D93B4]">
                <span className="h-px w-8 bg-[#3987F5]/50" aria-hidden="true" />
                <span>SCROLL TO DISCOVER</span>
              </div>
            </motion.div>

            {/* Hero Phone Showcase */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.7,
                delay: prefersReducedMotion ? 0 : 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-5"
            >
              <PhoneShowcase />
            </motion.div>
          </div>

          <div className="mt-8 flex justify-center lg:hidden">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D93B4]">
              SCROLL TO DISCOVER
            </span>
          </div>
        </div>
      </section>

      {/* 2. Infinite Marquee Strip */}
      <section
        aria-label="Featured voices and highlights"
        className="border-y border-[#9DB8E0]/12 bg-[#0c1424]/75 py-5"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7D93B4]">
            TIMELESS WORDS. EXTRAORDINARY VOICES.
          </p>
        </div>

        <div className="marquee-wrapper relative overflow-hidden">
          <div className="animate-marquee items-center gap-8">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
                <span className="font-display text-sm sm:text-base font-medium text-[#DCE5F0]/85 whitespace-nowrap">
                  {item}
                </span>
                <span aria-hidden="true" className="text-[#3987F5]/70">
                  ·
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Overview Section */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7FB4FF]">
                FAITH MEETS THOUGHTFUL DESIGN
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                A deeper connection. A simpler experience.
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {/* Card 1: Complete Quran */}
            <Reveal delay={0.05}>
              <Link
                to="/features"
                className="glass-card glass-card-hover group flex h-full flex-col justify-between rounded-[20px] p-6 sm:p-7"
              >
                <div>
                  {/* Animated Waveform Visual */}
                  <div
                    aria-hidden="true"
                    className="mb-6 flex h-24 items-end justify-center gap-1.5 rounded-2xl border border-[#9DB8E0]/10 bg-[#0a111f]/80 px-6 py-5"
                  >
                    {[0.45, 0.78, 0.55, 0.95, 0.68, 0.88, 0.52, 0.76, 0.42].map((h, i) => (
                      <span
                        key={i}
                        className="animate-wave-bar w-1.5 rounded-full bg-gradient-to-t from-[#3987F5] to-[#9DB8E0]"
                        style={{
                          height: `${Math.round(h * 52)}px`,
                          animationDelay: `${i * 0.12}s`,
                        }}
                      />
                    ))}
                  </div>
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-[#8CC0FF] transition-colors">
                    The Complete Quran
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9DB8E0]">
                    Every Surah. Just a tap away.
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#7FB4FF]">
                  <span>Explore streaming</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>

            {/* Card 2: Hifz Journey */}
            <Reveal delay={0.1}>
              <Link
                to="/features"
                className="glass-card glass-card-hover group flex h-full flex-col justify-between rounded-[20px] p-6 sm:p-7"
              >
                <div>
                  {/* Progress Ring Visual */}
                  <div
                    aria-hidden="true"
                    className="mb-6 flex h-24 items-center justify-center rounded-2xl border border-[#9DB8E0]/10 bg-[#0a111f]/80"
                  >
                    <div className="relative flex h-16 w-16 items-center justify-center">
                      <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
                        <circle
                          cx="32"
                          cy="32"
                          r="26"
                          fill="none"
                          stroke="rgba(157,184,224,0.16)"
                          strokeWidth="4.5"
                        />
                        <circle
                          cx="32"
                          cy="32"
                          r="26"
                          fill="none"
                          stroke="#3987F5"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          strokeDasharray={163.36}
                          strokeDashoffset={49}
                        />
                      </svg>
                      <span className="absolute font-display text-xs font-bold text-white tabular-nums">
                        70%
                      </span>
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-[#8CC0FF] transition-colors">
                    Hifz Journey
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9DB8E0]">
                    Small steps. Meaningful progress.
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#7FB4FF]">
                  <span>Track memorization</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>

            {/* Card 3: Instant Playback */}
            <Reveal delay={0.15}>
              <Link
                to="/features"
                className="glass-card glass-card-hover group flex h-full flex-col justify-between rounded-[20px] p-6 sm:p-7"
              >
                <div>
                  {/* Headphone Glow Visual */}
                  <div
                    aria-hidden="true"
                    className="mb-6 flex h-24 items-center justify-center rounded-2xl border border-[#9DB8E0]/10 bg-[#0a111f]/80"
                  >
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#3987F5]/40 bg-[#3987F5]/14 shadow-[0_0_32px_rgba(57,135,245,0.4)]">
                      <Headphones className="h-6 w-6 text-[#8CC0FF]" />
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-[#8CC0FF] transition-colors">
                    Instant Playback
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9DB8E0]">
                    Less waiting. More presence.
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#7FB4FF]">
                  <span>See how it feels</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div className="mt-10">
              <Link
                to="/features"
                className="inline-flex items-center gap-2 text-sm font-display font-semibold text-[#8CC0FF] hover:text-white transition-colors"
              >
                <span>Discover everything Tilawatify can do</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Top Qaris Section */}
      <section className="border-t border-[#9DB8E0]/10 bg-[#0c1424]/55 py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7FB4FF]">
                THE VOICES YOU LOVE MOST
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Meet our top Qari Quran.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#9DB8E0]">
                Sudais, Maher and Yasser — three of Tilawatify’s most loved voices, 114 Surahs each. Tap play and hear why.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {topQaris.map((reciter, index) => {
              const isCurrent =
                activeTrack?.reciter.id === reciter.id && activeTrack?.surahNumber === '001';
              const isCurrentPlaying = isCurrent && isPlaying;
              const isCurrentLoading = isCurrent && isLoading;

              return (
                <Reveal key={reciter.id} delay={index * 0.06}>
                  <article className="glass-card glass-card-hover group flex h-full flex-col overflow-hidden rounded-[22px]">
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#0a111f]">
                      <img
                        src={reciter.portrait}
                        alt={`Portrait of ${reciter.name}`}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${reciter.objectPosition} grayscale transition-[filter,transform] duration-500 group-hover:scale-[1.03] group-hover:grayscale-0`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0d1628] via-transparent to-transparent"
                      />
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
                          isCurrentPlaying
                            ? `Pause Al-Fatihah by ${reciter.name}`
                            : `Play Al-Fatihah preview by ${reciter.name}`
                        }
                        className="glow-button absolute right-4 bottom-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#3987F5] text-white hover:bg-[#4993fa] cursor-pointer"
                      >
                        {isCurrentLoading ? (
                          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        ) : isCurrentPlaying ? (
                          <Pause className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <Play className="h-5 w-5 translate-x-[1px]" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-medium text-[#7FB4FF]">
                          {reciter.surahCount} Surahs · {reciter.style}
                        </p>
                        <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                          {reciter.name}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#9DB8E0]">
                          {reciter.highlight}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#9DB8E0]/10 flex items-center justify-between text-xs text-[#8FA4C4]">
                        <span>Preview: Al-Fatihah</span>
                        <Link
                          to={`/reciters?reciter=${reciter.id}`}
                          className="font-semibold text-[#8CC0FF] hover:text-white transition-colors"
                        >
                          Details
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-10">
              <Link
                to="/reciters"
                className="inline-flex items-center gap-2 text-sm font-display font-semibold text-[#8CC0FF] hover:text-white transition-colors"
              >
                <span>Meet all the reciters</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Reflection Blockquote */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[900px] px-4 text-center sm:px-6">
          <Reveal>
            <div className="mx-auto mb-8 h-px w-16 bg-[#3987F5]/60" aria-hidden="true" />
            <blockquote className="font-display text-2xl font-semibold leading-snug tracking-tight text-white sm:text-4xl text-balance">
              “Let the words bring you back to what truly matters.”
            </blockquote>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7FB4FF]">
              A QUIETER MOMENT. A STRONGER CONNECTION.
            </p>
            <div className="mx-auto mt-8 h-px w-16 bg-[#3987F5]/60" aria-hidden="true" />
          </Reveal>
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="relative overflow-hidden border-t border-[#9DB8E0]/12 py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 65% at 50% 50%, rgba(57, 135, 245, 0.14), transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-[800px] px-4 text-center sm:px-6">
          <Reveal>
            <div className="mb-5 flex justify-center">
              <TilawatifyLogo size={48} className="shadow-[0_0_28px_rgba(57,135,245,0.3)]" />
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl text-balance">
              Your Quran. Always with you.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-[#9DB8E0]">
              Free on Android 7.0 and above. Complete 114-Surah streaming with zero distractions.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <DownloadButton variant="primary">Download App</DownloadButton>
              <Link
                to="/download"
                className="inline-flex items-center gap-2 rounded-xl border border-[#9DB8E0]/25 bg-[#101827]/75 px-5 py-3.5 text-sm sm:text-[15px] font-display font-semibold text-[#DCE5F0] hover:border-[#3987F5]/55 hover:bg-[#162238] hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Installation guide</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-7 flex justify-center">
              <LiveDownloadCounter variant="compact" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
