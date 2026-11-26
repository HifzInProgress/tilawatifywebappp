import { assetUrl } from '@/src/constants/assets';

export const OFFICIAL_APP_SCREENSHOT_SRC = assetUrl(
  'assets/aistudio/Screenshot_2026_1125_193149_4ccfed28.jpg',
);

export function PhoneShowcase() {
  return (
    <div className="relative mx-auto flex w-full max-w-[340px] flex-col items-center select-none">
      {/* Radiant arch linework & blue halo behind phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 flex items-center justify-center"
      >
        <div
          className="h-80 w-80 rounded-full blur-[70px]"
          style={{ background: 'rgba(57, 135, 245, 0.24)' }}
        />
      </div>

      {/* Faint orbital rings */}
      <div
        aria-hidden="true"
        className="animate-orbit-slow pointer-events-none absolute top-1/2 left-1/2 -z-0 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#3987F5]/14"
      >
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#3987F5]/65 shadow-[0_0_10px_rgba(57,135,245,0.9)]" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-0 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#DCE5F0]/10"
      />

      {/* Radiant Islamic arch wireframe behind phone */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 440"
        className="pointer-events-none absolute -top-6 left-1/2 -z-0 h-[440px] w-[320px] -translate-x-1/2 text-[#3987F5]/20"
        fill="none"
      >
        <path
          d="M36 420V176C36 98 92 44 160 22C228 44 284 98 284 176V420"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M58 420V184C58 118 104 72 160 52C216 72 262 118 262 184V420"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
      </svg>

      {/* Floating smartphone chassis (strictly non-interactive) */}
      <div
        role="img"
        aria-label="Static showcase of the Tilawatify Android app home screen featuring Continue your Hifz journey, Resume Listening, Quick Access, Your Progress, and audio controls."
        className="animate-phone-float pointer-events-none relative z-10 w-[274px] sm:w-[292px]"
      >
        {/* Hardware side buttons */}
        <div
          aria-hidden="true"
          className="absolute top-24 -right-[3px] h-12 w-[3px] rounded-r-sm bg-gradient-to-b from-[#7B92B2] to-[#3B4C66]"
        />
        <div
          aria-hidden="true"
          className="absolute top-20 -left-[3px] h-9 w-[3px] rounded-l-sm bg-gradient-to-b from-[#7B92B2] to-[#3B4C66]"
        />
        <div
          aria-hidden="true"
          className="absolute top-32 -left-[3px] h-9 w-[3px] rounded-l-sm bg-gradient-to-b from-[#7B92B2] to-[#3B4C66]"
        />

        {/* Metallic outer frame */}
        <div className="rounded-[38px] bg-gradient-to-b from-[#495B78] via-[#1C273B] to-[#31415C] p-[2.5px] shadow-[0_32px_70px_-18px_rgba(2,7,20,0.95),0_0_40px_-12px_rgba(57,135,245,0.38)]">
          {/* Inner bezel */}
          <div className="relative overflow-hidden rounded-[36px] bg-[#060B15] p-2.5">
            {/* Subtle glass gloss reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent"
            />

            {/* Screen viewport matching the exact screenshot proportions */}
            <div className="relative overflow-hidden rounded-[28px] bg-[#071122]">
              {/* Top bezel strip with camera punch-hole so nothing overlaps the app header */}
              <div className="flex h-5 items-center justify-between bg-[#081224] px-4 text-[9px] font-medium text-[#9DB8E0]/80">
                <span>9:41</span>
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full bg-[#03060C] ring-1 ring-white/10"
                />
                <span>5G</span>
              </div>

              {/* Exact provided Tilawatify Android home screen screenshot */}
              <img
                src={OFFICIAL_APP_SCREENSHOT_SRC}
                alt="Tilawatify Android app home screen showing Assalamu Alaikum! Continue your Hifz journey, Resume Listening button, Quick Access, Your Progress, and bottom navigation bar"
                className="block w-full aspect-[631/1266] object-contain bg-[#071122]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Explicit label clarifying static non-interactive showcase */}
      <p className="mt-4 text-center text-[11px] uppercase tracking-[0.18em] text-[#7D93B4]">
        Static app showcase
      </p>
    </div>
  );
}
