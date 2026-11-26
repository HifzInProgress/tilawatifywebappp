import type { CSSProperties } from 'react';

const PARTICLES = Array.from({ length: 34 }, (_, i) => {
  const left = ((i * 29 + 7) % 97) + 1;
  const top = ((i * 41 + 13) % 94) + 3;
  const size = (i % 3) + 1.5;
  const dur = 12 + (i % 9) * 2.2;
  const delay = -(i % 10) * 1.4;
  const dx = (i % 2 === 0 ? 1 : -1) * (8 + (i % 5) * 4);
  const dy = -(14 + (i % 6) * 5);
  return { id: i, left, top, size, dur, delay, dx, dy };
});

export function AtmosphericBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle top radial midnight sheen */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(57, 135, 245, 0.12), transparent 65%)',
        }}
      />

      {/* Two drifting blurred light orbs */}
      <div
        className="animate-orb-a absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full blur-[120px]"
        style={{ background: 'rgba(57, 135, 245, 0.13)' }}
      />
      <div
        className="animate-orb-b absolute top-[45%] -right-28 h-[460px] w-[460px] rounded-full blur-[140px]"
        style={{ background: 'rgba(157, 184, 224, 0.08)' }}
      />

      {/* Faint Islamic geometric corner pattern */}
      <svg
        className="absolute top-0 right-0 h-[440px] w-[440px] text-[#DCE5F0]/[0.038]"
        viewBox="0 0 240 240"
        fill="none"
      >
        <g stroke="currentColor" strokeWidth="0.75">
          <polygon points="120,20 155,55 155,105 120,140 85,105 85,55" />
          <polygon points="120,36 144,60 144,100 120,124 96,100 96,60" />
          <polygon points="180,20 215,55 215,105 180,140 145,105 145,55" />
          <polygon points="180,80 215,115 215,165 180,200 145,165 145,115" />
          <circle cx="150" cy="80" r="64" strokeDasharray="3 5" />
          <circle cx="180" cy="50" r="38" />
        </g>
      </svg>

      {/* 34 drifting particles */}
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="animate-particle absolute rounded-full bg-[#DCE5F0]"
          style={
            {
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              '--dx': `${p.dx}px`,
              '--dy': `${p.dy}px`,
              '--dur': `${p.dur}s`,
              animationDelay: `${p.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
