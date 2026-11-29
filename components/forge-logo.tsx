import Link from 'next/link';
import { cn } from '@/lib/utils';

export function ForgeMark() {
  return (
    <svg viewBox="7 6.6 19 19" fill="none" aria-hidden="true" className="forge-wordmark-initial">
      <path d="M11 23V9.5h11.5M11 16h8.5" stroke="currentColor" strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round" />
      <g fill="hsl(var(--ember))">
        <circle cx="22.5" cy="9.5" r="2.6" />
        <circle cx="19.5" cy="16" r="2.6" />
        <circle cx="11" cy="23" r="2.6" />
      </g>
    </svg>
  );
}

export function ForgeWordmark({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="Forge home" className={cn('forge-wordmark', className)}>
      <ForgeMark />
      <span aria-hidden="true">orge</span>
    </Link>
  );
}
