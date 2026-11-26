import { assetUrl } from '@/src/constants/assets';

export const OFFICIAL_LOGO_SRC = assetUrl(
  'assets/aistudio/tilawatify-logo-transparent_88143607.png',
);

interface TilawatifyLogoProps {
  size?: number;
  variant?: 'boxed' | 'mark';
  className?: string;
}

export function TilawatifyLogo({
  size = 36,
  variant = 'boxed',
  className = '',
}: TilawatifyLogoProps) {
  if (variant === 'mark') {
    return (
      <img
        src={OFFICIAL_LOGO_SRC}
        alt="Tilawatify logo"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className={`object-contain shrink-0 select-none ${className}`}
      />
    );
  }

  return (
    <span
      style={{ width: size, height: size, borderRadius: Math.max(8, Math.round(size * 0.25)) }}
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden border border-[#9DB8E0]/20 bg-[#060911] p-[2%] select-none ${className}`}
    >
      <img
        src={OFFICIAL_LOGO_SRC}
        alt="Tilawatify logo"
        width={size}
        height={size}
        className="h-full w-full scale-[1.12] object-contain"
      />
    </span>
  );
}
