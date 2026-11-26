import type { ReactNode } from 'react';
import { Download } from 'lucide-react';
import { TILAWATIFY_APK_URL } from '@/src/constants/download';
import { useDownloadCounter } from '@/src/context/DownloadCounterContext';

export type DownloadButtonVariant = 'primary' | 'secondary' | 'nav' | 'inline';

interface DownloadButtonProps {
  children?: ReactNode;
  variant?: DownloadButtonVariant;
  className?: string;
  showIcon?: boolean;
  onAfterClick?: () => void;
}

export function DownloadButton({
  children = 'Download App',
  variant = 'primary',
  className = '',
  showIcon = true,
  onAfterClick,
}: DownloadButtonProps) {
  const { recordDownload } = useDownloadCounter();

  const handleClick = () => {
    recordDownload();
    onAfterClick?.();
  };

  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-display font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3987F5] focus-visible:outline-offset-2';

  const variantStyles: Record<DownloadButtonVariant, string> = {
    primary:
      'glow-button rounded-xl bg-[#3987F5] px-6 py-3.5 text-sm sm:text-[15px] text-white hover:bg-[#4993fa]',
    secondary:
      'rounded-xl border border-[#9DB8E0]/25 bg-[#101827]/75 px-5 py-3 text-sm text-[#DCE5F0] hover:border-[#3987F5]/55 hover:bg-[#162238] transition-colors',
    nav:
      'glow-button rounded-xl bg-[#3987F5] px-4 py-2 text-xs sm:text-sm text-white hover:bg-[#4993fa]',
    inline:
      'text-sm text-[#60A5FA] hover:text-white underline-offset-4 hover:underline transition-colors',
  };

  return (
    <a
      href={TILAWATIFY_APK_URL}
      download="Tilawatify.apk"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {showIcon && <Download className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </a>
  );
}
