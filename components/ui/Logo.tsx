import Link from 'next/link';
import { site } from '@/lib/constants';

export function Logo({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const primary = variant === 'dark' ? 'text-[#1b1e1d]' : 'text-white';
  const secondary = variant === 'dark' ? 'text-[#868d8a]' : 'text-[#a0a7a4]';

  return (
    <Link
      href="/"
      aria-label={`${site.name} home`}
      className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-theme-primary"
    >
      <span className="grid size-10 shrink-0 place-items-center transition-transform duration-300 group-hover:-rotate-3 sm:size-11">
        <svg viewBox="0 0 120 120" className="size-full" aria-hidden="true">
          <path d="M60 8l44 26v52L60 112 16 86V34z" fill="#232927" stroke="#2f7d57" strokeWidth="6" strokeLinejoin="round" />
          <path d="M42 82V38h9v16h18V38h9v44h-9V63H51v19z" fill="#f2f4f3" />
          <circle cx="88" cy="86" r="8" fill="#6dbb90" />
        </svg>
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span className={`text-[17px] font-black tracking-tight sm:text-lg ${primary}`}>
          HUMBLE
        </span>
        <span className={`mt-1 text-[7.5px] font-extrabold uppercase tracking-[0.22em] sm:text-[8px] ${secondary}`}>
          Store BD
        </span>
      </span>
    </Link>
  );
}
