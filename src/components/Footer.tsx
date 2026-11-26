import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { TilawatifyLogo } from '@/src/components/TilawatifyLogo';
import { DownloadButton } from '@/src/components/DownloadButton';
import { TILAWATIFY_GITHUB_URL } from '@/src/constants/download';

const EXPLORE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/features', label: 'Features' },
  { to: '/reciters', label: 'Reciters' },
  { to: '/pro', label: 'Tilawatify Pro' },
  { to: '/download', label: 'Install Guide' },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#9DB8E0]/12 bg-[#070d19]/90">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <TilawatifyLogo size={36} />
              <span className="font-display text-xl font-bold tracking-tight text-white">
                Tilawatify.
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9DB8E0]">
              Your complete Quran companion. A little closer, every day.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <DownloadButton variant="secondary">Download App</DownloadButton>
              <a
                href={TILAWATIFY_GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9DB8E0] hover:text-white transition-colors"
              >
                <span>Find us on GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Explore links */}
          <div className="md:col-span-3 md:col-start-7">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7D93B4]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#B6C7DE] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Android release note */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7D93B4]">
              Android Release
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9DB8E0]">
              Tilawatify v1.0.0 for Android 7.0 and above. Website previews stream via MP3Quran.net; the complete 114-Surah experience lives in the app.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#9DB8E0]/10 pt-6 text-xs text-[#7D93B4] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Tilawatify. Built with stillness and care.</p>
          <p>May every listen bring peace to your day.</p>
        </div>
      </div>
    </footer>
  );
}
