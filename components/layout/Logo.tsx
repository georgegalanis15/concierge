import { Link } from '@/i18n/navigation';
import { site } from '@/content/site';
import { cn } from '@/lib/utils';

/** Text wordmark. Replace with an SVG logo when one is available. */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className={cn('group inline-flex flex-col leading-none', className)}>
      <span className="font-serif text-2xl font-medium tracking-tight">{site.shortName}</span>
      <span className="mt-1 text-[0.62rem] font-medium tracking-[0.3em] uppercase opacity-70">Private Services</span>
      <span className="sr-only"> — {site.name}</span>
    </Link>
  );
}
