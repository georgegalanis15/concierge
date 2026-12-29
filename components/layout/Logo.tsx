import { Link } from '@/i18n/navigation';
import { site } from '@/content/site';
import { cn } from '@/lib/utils';

/**
 * The Arch mark: an arch with a bronze keystone on a ground line.
 * Strokes follow the text colour (currentColor); the keystone uses the bronze accent.
 * The same artwork lives in public/brand/*.svg and app/icon.svg; keep them in step.
 */
export function ArchMark({ className, accent = 'light' }: { className?: string; accent?: 'light' | 'dark' }) {
  return (
    <svg viewBox="0 0 48 56" aria-hidden="true" focusable="false" className={className}>
      <path d="M7 52V24a17 17 0 0 1 34 0v28" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M15 52V25a9 9 0 0 1 18 0v27" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".55" />
      <path d="M20.9 3h6.2l-1.2 6.8h-3.8z" className={accent === 'dark' ? 'fill-bronze-400' : 'fill-bronze-500'} />
      <path d="M3 52.5h42" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

/** Logo lockup: Arch mark, bronze rule, then the "Clearbook / Private Services" wordmark. */
export function Logo({
  className,
  onClick,
  onDark = false,
}: {
  className?: string;
  onClick?: () => void;
  onDark?: boolean;
}) {
  return (
    <Link href="/" onClick={onClick} className={cn('group inline-flex shrink-0 items-center gap-3.5', className)}>
      <ArchMark accent={onDark ? 'dark' : 'light'} className="h-10 w-auto shrink-0" />
      <span aria-hidden="true" className={cn('w-px self-stretch', onDark ? 'bg-bronze-400/80' : 'bg-bronze-500/80')} />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-2xl font-medium tracking-tight">{site.shortName}</span>
        <span className="mt-1 text-[0.62rem] font-medium tracking-[0.3em] whitespace-nowrap uppercase opacity-70">
          Private Services
        </span>
      </span>
    </Link>
  );
}
