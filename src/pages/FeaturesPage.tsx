import { useState, type KeyboardEvent } from 'react';
import {
  Check,
  Heart,
  Loader2,
  Moon,
  Pause,
  Play,
  Search,
  Sun,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { DownloadButton } from '@/src/components/DownloadButton';
import { LiveDownloadCounter } from '@/src/components/LiveDownloadCounter';
import { FaqAccordion, type FaqItem } from '@/src/components/FaqAccordion';
import { Reveal } from '@/src/components/MotionPrimitives';
import { TilawatifyLogo } from '@/src/components/TilawatifyLogo';
import { PREVIEW_SURAHS, RECITERS } from '@/src/data/reciters';
import { useAudio } from '@/src/context/AudioContext';

const FEATURE_TABS = [
  {
    id: 'streaming',
    title: '114-Surah instant streaming',
    subtitle: 'Searchable Surah previews with real audio',
  },
  {
    id: 'offline',
    title: 'Offline mode & smart error handling',
    subtitle: 'Graceful fallback when signal drops',
  },
  {
    id: 'hifz',
    title: 'Hifz progress tracker',
    subtitle: 'Calm memorization checklists & steady counts',
  },
  {
    id: 'playlists',
    title: 'Custom playlists & favourites',
    subtitle: 'Organize Surahs for every time of day',
  },
  {
    id: 'midnight',
    title: 'Midnight blue UI',
    subtitle: 'Designed for night prayer and low glare',
  },
] as const;

type FeatureTabId = (typeof FEATURE_TABS)[number]['id'];

const HIFZ_INITIAL = [
  { id: '001', name: 'Al-Fatihah', ayahs: 7, done: true },
  { id: '108', name: 'Al-Kawthar', ayahs: 3, done: true },
  { id: '112', name: 'Al-Ikhlas', ayahs: 4, done: true },
  { id: '113', name: 'Al-Falaq', ayahs: 5, done: false },
  { id: '114', name: 'An-Nas', ayahs: 6, done: false },
];

const FEATURES_FAQ: FaqItem[] = [
  {
    id: 'free-surahs',
    question: 'Are all 114 Surahs free to stream in Tilawatify?',
    answer:
      'Yes. Streaming all 114 Surahs across every featured reciter, Hifz progress tracking, and favourites are completely free in the Tilawatify Android app.',
  },
  {
    id: 'offline-pro',
    question: 'Does offline audio downloading require Tilawatify Pro?',
    answer:
      'Yes. Saving Surahs directly to your phone for offline listening—alongside unlimited playlists, ad-free listening, and manual seeking/scrubbing—is part of Tilawatify Pro.',
  },
  {
    id: 'demos-vs-app',
    question: 'How do these website previews compare to the Android app?',
    answer:
      'Each interactive panel on this page is a compact website preview so you can feel the rhythm of Tilawatify before installing. The complete 114-Surah library, Hifz sync, and background playback live inside the Android app.',
  },
  {
    id: 'android-req',
    question: 'Which Android devices are supported?',
    answer:
      'Tilawatify runs smoothly on Android 7.0 (Nougat) and above, with a lightweight 33.4 MB APK footprint.',
  },
];

export function FeaturesPage() {
  const prefersReducedMotion = useReducedMotion();
  const { activeTrack, isPlaying, isLoading, playTrack } = useAudio();
  const previewReciter = RECITERS[0]; // Mishary Rashid Alafasy

  const [activeTab, setActiveTab] = useState<FeatureTabId>('streaming');
  const [surahQuery, setSurahQuery] = useState('');
  const [isOfflineSim, setIsOfflineSim] = useState(false);
  const [hifzList, setHifzList] = useState(HIFZ_INITIAL);
  const [playlistName, setPlaylistName] = useState('Moments of reflection');
  const [likedSurahs, setLikedSurahs] = useState<string[]>(['001', '055']);
  const [lightComparison, setLightComparison] = useState(false);

  const filteredSurahs = PREVIEW_SURAHS.filter(
    (s) =>
      s.name.toLowerCase().includes(surahQuery.trim().toLowerCase()) ||
      s.meaning.toLowerCase().includes(surahQuery.trim().toLowerCase()),
  );

  const memorizedCount = hifzList.filter((s) => s.done).length;
  const hifzPercent = Math.round((memorizedCount / hifzList.length) * 100);

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      const next = FEATURE_TABS[(index + 1) % FEATURE_TABS.length];
      setActiveTab(next.id);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = FEATURE_TABS[(index - 1 + FEATURE_TABS.length) % FEATURE_TABS.length];
      setActiveTab(prev.id);
    }
  };

  const toggleHifz = (id: string) => {
    setHifzList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    );
  };

  const toggleLiked = (num: string) => {
    setLikedSurahs((prev) =>
      prev.includes(num) ? prev.filter((item) => item !== num) : [...prev, num],
    );
  };

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7FB4FF]">
              CRAFTED FOR DAILY PRESENCE
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl text-balance">
              Tilawatify Features.
            </h1>
            <p className="mt-2 font-display text-2xl font-semibold text-[#9DB8E0] sm:text-3xl">
              More than listening.
            </p>
          </div>
        </Reveal>

        {/* Interactive Feature Explorer */}
        <section aria-label="Interactive feature explorer" className="mt-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            {/* Tablist: vertical on desktop, stacked/scrollable on mobile */}
            <div
              role="tablist"
              aria-label="Tilawatify feature previews"
              className="flex flex-col gap-2 lg:col-span-4"
            >
              {FEATURE_TABS.map((tab, index) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`tab-${tab.id}`}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`rounded-2xl border px-4 py-3.5 text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#3987F5]/55 bg-[#3987F5]/14 text-white shadow-[0_12px_32px_-16px_rgba(57,135,245,0.6)]'
                        : 'border-[#9DB8E0]/12 bg-[#101827]/65 text-[#B6C7DE] hover:border-[#9DB8E0]/30 hover:text-white'
                    }`}
                  >
                    <p className="font-display text-sm sm:text-base font-semibold">
                      {tab.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#8FA4C4]">{tab.subtitle}</p>
                  </button>
                );
              })}
            </div>

            {/* Active Feature Preview Panel */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  id={`panel-${activeTab}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${activeTab}`}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                  className="glass-card rounded-[22px] p-5 sm:p-8"
                >
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#9DB8E0]/12 pb-3.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7FB4FF]">
                      Interactive website preview
                    </span>
                    <span className="text-xs text-[#8FA4C4]">
                      Preview only · Full 114-Surah app on Android
                    </span>
                  </div>

                  {/* 1. 114-Surah instant streaming */}
                  {activeTab === 'streaming' && (
                    <div>
                      <div className="relative">
                        <Search
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7D93B4]"
                        />
                        <input
                          type="search"
                          value={surahQuery}
                          onChange={(e) => setSurahQuery(e.target.value)}
                          placeholder="Search sample Surahs (e.g. Ar-Rahman, Al-Mulk)"
                          aria-label="Search sample Surahs"
                          className="w-full rounded-xl border border-[#9DB8E0]/20 bg-[#0a111f]/80 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-[#7D93B4] focus:border-[#3987F5] focus:outline-none"
                        />
                      </div>

                      <p className="mt-3 text-xs text-[#8FA4C4]">
                        Voice preview: {previewReciter.name} via MP3Quran.net
                      </p>

                      <div className="mt-4 space-y-2.5">
                        {filteredSurahs.length === 0 ? (
                          <p className="rounded-xl border border-[#9DB8E0]/12 bg-[#0a111f]/60 p-4 text-sm text-[#9DB8E0]">
                            No sample Surah matched “{surahQuery}”. All 114 Surahs are searchable inside the Android app.
                          </p>
                        ) : (
                          filteredSurahs.map((surah) => {
                            const isCurrent =
                              activeTrack?.reciter.id === previewReciter.id &&
                              activeTrack?.surahNumber === surah.number;
                            const currentPlaying = isCurrent && isPlaying;
                            const currentLoading = isCurrent && isLoading;

                            return (
                              <div
                                key={surah.number}
                                className="flex items-center justify-between gap-3 rounded-xl border border-[#9DB8E0]/12 bg-[#0a111f]/70 px-4 py-3"
                              >
                                <div className="flex min-w-0 items-center gap-3.5">
                                  <span className="font-display text-xs font-semibold text-[#7FB4FF] tabular-nums">
                                    {surah.number}
                                  </span>
                                  <div className="min-w-0">
                                    <p className="truncate font-display text-sm font-semibold text-white">
                                      {surah.name}{' '}
                                      <span className="font-normal text-[#8FA4C4]">
                                        · {surah.meaning}
                                      </span>
                                    </p>
                                    <p className="text-xs text-[#7D93B4]">
                                      {surah.ayahs} ayahs · {surah.arabicName}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-3 shrink-0">
                                  {currentPlaying && (
                                    <div
                                      aria-hidden="true"
                                      className="hidden sm:flex h-5 items-end gap-0.5"
                                    >
                                      {[0.5, 0.9, 0.6, 1].map((h, i) => (
                                        <span
                                          key={i}
                                          className="animate-wave-bar w-1 rounded-full bg-[#3987F5]"
                                          style={{
                                            height: `${Math.round(h * 16)}px`,
                                            animationDelay: `${i * 0.14}s`,
                                          }}
                                        />
                                      ))}
                                    </div>
                                  )}

                                  <button
                                    type="button"
                                    onClick={() =>
                                      playTrack({
                                        reciter: previewReciter,
                                        surahNumber: surah.number,
                                        surahName: surah.name,
                                        surahArabic: surah.arabicName,
                                      })
                                    }
                                    aria-label={
                                      currentPlaying
                                        ? `Pause ${surah.name}`
                                        : `Play ${surah.name}`
                                    }
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#3987F5]/20 text-[#8CC0FF] hover:bg-[#3987F5] hover:text-white transition-colors cursor-pointer"
                                  >
                                    {currentLoading ? (
                                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                                    ) : currentPlaying ? (
                                      <Pause className="h-4 w-4" aria-hidden="true" />
                                    ) : (
                                      <Play className="h-4 w-4 translate-x-[0.5px]" aria-hidden="true" />
                                    )}
                                  </button>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}

                  {/* 2. Offline mode & smart error handling */}
                  {activeTab === 'offline' && (
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#9DB8E0]/15 bg-[#0a111f]/75 p-4">
                        <div className="flex items-center gap-3">
                          {isOfflineSim ? (
                            <WifiOff className="h-5 w-5 text-amber-300" aria-hidden="true" />
                          ) : (
                            <Wifi className="h-5 w-5 text-[#3987F5]" aria-hidden="true" />
                          )}
                          <div>
                            <p className="font-display text-sm font-semibold text-white">
                              {isOfflineSim ? 'Simulated state: Offline' : 'Simulated state: Connected'}
                            </p>
                            <p className="text-xs text-[#8FA4C4]">
                              Toggle to preview how Tilawatify behaves without mobile data.
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setIsOfflineSim((v) => !v)}
                          aria-pressed={isOfflineSim}
                          className="rounded-xl border border-[#9DB8E0]/25 bg-[#142038] px-4 py-2 text-xs font-display font-semibold text-white hover:border-[#3987F5] transition-colors cursor-pointer"
                        >
                          {isOfflineSim ? 'Restore connection' : 'Simulate offline'}
                        </button>
                      </div>

                      <div className="mt-4 space-y-2.5">
                        <div className="flex items-center justify-between rounded-xl border border-[#3987F5]/30 bg-[#3987F5]/10 px-4 py-3">
                          <div>
                            <p className="font-display text-sm font-semibold text-white">
                              Surah Al-Kahf · Saved on device
                            </p>
                            <p className="text-xs text-[#B6C7DE]">
                              Ready to play with zero connection (Pro offline download)
                            </p>
                          </div>
                          <span className="text-xs font-semibold text-[#8CC0FF]">Available</span>
                        </div>

                        <div className="flex items-center justify-between rounded-xl border border-[#9DB8E0]/12 bg-[#0a111f]/65 px-4 py-3">
                          <div>
                            <p className="font-display text-sm font-semibold text-white">
                              Surah Yasin · Streaming only
                            </p>
                            <p className="text-xs text-[#9DB8E0]">
                              {isOfflineSim
                                ? 'No connection detected. Play a downloaded Surah or reconnect to stream.'
                                : 'Streams instantly over Wi-Fi or mobile data.'}
                            </p>
                          </div>
                          <span className="text-xs text-[#8FA4C4]">
                            {isOfflineSim ? 'Paused cleanly' : 'Online'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 3. Hifz progress tracker */}
                  {activeTab === 'hifz' && (
                    <div>
                      <div className="rounded-xl border border-[#9DB8E0]/15 bg-[#0a111f]/75 p-4">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-sm font-semibold text-white">
                            Short Surah Hifz Sample
                          </span>
                          <span className="font-display text-sm font-bold text-[#7FB4FF] tabular-nums">
                            {memorizedCount} / {hifzList.length} memorized ({hifzPercent}%)
                          </span>
                        </div>
                        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#9DB8E0]/15">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#3987F5] to-[#8CC0FF] transition-all duration-300"
                            style={{ width: `${hifzPercent}%` }}
                          />
                        </div>
                      </div>

                      <ul className="mt-4 space-y-2">
                        {hifzList.map((item) => (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => toggleHifz(item.id)}
                              aria-pressed={item.done}
                              className="flex w-full items-center justify-between rounded-xl border border-[#9DB8E0]/12 bg-[#0a111f]/70 px-4 py-3 text-left hover:border-[#3987F5]/40 transition-colors cursor-pointer"
                            >
                              <div className="flex items-center gap-3">
                                <span
                                  className={`flex h-5 w-5 items-center justify-center rounded-md border transition-colors ${
                                    item.done
                                      ? 'border-[#3987F5] bg-[#3987F5] text-white'
                                      : 'border-[#9DB8E0]/35 bg-transparent'
                                  }`}
                                >
                                  {item.done && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                                </span>
                                <span className="font-display text-sm font-medium text-white">
                                  {item.name}
                                </span>
                              </div>
                              <span className="text-xs text-[#8FA4C4] tabular-nums">
                                {item.ayahs} ayahs
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* 4. Custom playlists & favourites */}
                  {activeTab === 'playlists' && (
                    <div>
                      <label
                        htmlFor="sample-playlist-name"
                        className="block text-xs font-medium text-[#9DB8E0]"
                      >
                        Rename sample playlist
                      </label>
                      <input
                        id="sample-playlist-name"
                        type="text"
                        value={playlistName}
                        onChange={(e) => setPlaylistName(e.target.value)}
                        maxLength={48}
                        className="mt-1.5 w-full rounded-xl border border-[#9DB8E0]/20 bg-[#0a111f]/80 px-4 py-2.5 font-display text-sm font-semibold text-white focus:border-[#3987F5] focus:outline-none"
                      />

                      <p className="mt-4 text-xs text-[#8FA4C4]">
                        Playlist: <strong className="text-white">{playlistName || 'Untitled playlist'}</strong> · {likedSurahs.length} favourited
                      </p>

                      <div className="mt-3 space-y-2">
                        {PREVIEW_SURAHS.map((surah) => {
                          const liked = likedSurahs.includes(surah.number);
                          return (
                            <div
                              key={surah.number}
                              className="flex items-center justify-between rounded-xl border border-[#9DB8E0]/12 bg-[#0a111f]/70 px-4 py-3"
                            >
                              <div>
                                <p className="font-display text-sm font-semibold text-white">
                                  {surah.name}
                                </p>
                                <p className="text-xs text-[#8FA4C4]">{surah.meaning}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleLiked(surah.number)}
                                aria-pressed={liked}
                                aria-label={
                                  liked
                                    ? `Remove ${surah.name} from favourites`
                                    : `Add ${surah.name} to favourites`
                                }
                                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                                  liked
                                    ? 'border-rose-400/35 bg-rose-500/15 text-rose-300'
                                    : 'border-[#9DB8E0]/15 bg-[#101827] text-[#8FA4C4] hover:text-white'
                                }`}
                              >
                                <Heart
                                  className={`h-4 w-4 ${liked ? 'fill-current' : ''}`}
                                  aria-hidden="true"
                                />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* 5. Midnight blue UI */}
                  {activeTab === 'midnight' && (
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <p className="text-sm text-[#B6C7DE]">
                          Compare Tilawatify’s default Midnight Blue reading surface with a daylight preview.
                        </p>
                        <button
                          type="button"
                          onClick={() => setLightComparison((v) => !v)}
                          aria-pressed={lightComparison}
                          className="inline-flex items-center gap-2 rounded-xl border border-[#9DB8E0]/25 bg-[#142038] px-4 py-2 text-xs font-display font-semibold text-white hover:border-[#3987F5] transition-colors cursor-pointer shrink-0"
                        >
                          {lightComparison ? (
                            <>
                              <Moon className="h-3.5 w-3.5 text-[#7FB4FF]" aria-hidden="true" />
                              <span>Back to Midnight</span>
                            </>
                          ) : (
                            <>
                              <Sun className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                              <span>Preview Light Mode</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div
                        className={`rounded-2xl border p-5 transition-colors duration-200 ${
                          lightComparison
                            ? 'border-slate-200 bg-[#F5F7FB] text-slate-900'
                            : 'border-[#9DB8E0]/15 bg-[#0a111f] text-[#DCE5F0]'
                        }`}
                      >
                        <p
                          className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
                            lightComparison ? 'text-blue-700' : 'text-[#7FB4FF]'
                          }`}
                        >
                          {lightComparison ? 'Daylight comparison' : 'Midnight Blue default'}
                        </p>
                        <p className="mt-2 font-display text-lg font-bold">
                          Surah Al-Mulk · Ayah 1
                        </p>
                        <p
                          className={`mt-2 text-sm leading-relaxed ${
                            lightComparison ? 'text-slate-600' : 'text-[#9DB8E0]'
                          }`}
                        >
                          Soft navy surfaces eliminate harsh screen glare during Fajr and late-night recitation while preserving crisp silver legibility.
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Principles Section */}
        <section className="mt-24 border-t border-[#9DB8E0]/12 pt-16">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7FB4FF]">
                OUR PRINCIPLES
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Made to feel effortless. Built to mean more.
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                num: '01.',
                title: 'A complete experience',
                body: 'All 114 Surahs and seven distinguished reciters sit right at the center of the app, with no cluttered social feeds in your way.',
              },
              {
                num: '02.',
                title: 'Your next moment within reach',
                body: 'Resume Listening remembers where you paused, and your Hifz tracker keeps small daily progress calm and visible.',
              },
              {
                num: '03.',
                title: 'More freedom with Pro',
                body: 'When you want offline downloads, unlimited playlists, and manual ayah scrubbing, Tilawatify Pro unlocks it cleanly.',
              },
            ].map((item, idx) => (
              <Reveal key={item.num} delay={idx * 0.06}>
                <div className="glass-card h-full rounded-[20px] p-6">
                  <p className="font-display text-sm font-semibold text-[#7FB4FF]">{item.num}</p>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9DB8E0]">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-24">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Frequently asked questions
            </h2>
          </Reveal>
          <FaqAccordion items={FEATURES_FAQ} className="mt-6" />
        </section>

        {/* Final CTA */}
        <section className="mt-24">
          <Reveal>
            <div className="glass-card rounded-[22px] p-8 text-center sm:p-12">
              <div className="mb-5 flex justify-center">
                <TilawatifyLogo size={46} className="shadow-[0_0_24px_rgba(57,135,245,0.28)]" />
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
                Carry the full Tilawatify app with you.
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base text-[#9DB8E0]">
                Download the Android APK directly—fast, clean, and ready for your daily routine.
              </p>
              <div className="mt-7 flex justify-center">
                <DownloadButton variant="primary">Download App</DownloadButton>
              </div>
              <div className="mt-5 flex justify-center">
                <LiveDownloadCounter variant="compact" />
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
