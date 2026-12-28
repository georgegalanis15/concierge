import { useTranslations } from 'next-intl';
import { site } from '@/content/site';
import { cn } from '@/lib/utils';

/** Small "Draft — for review" label. Hidden everywhere when `site.showReviewMarkers` is false. */
export function ReviewMarker({ className }: { className?: string }) {
  const t = useTranslations('common');
  if (!site.showReviewMarkers) return null;
  return (
    <span
      className={cn(
        'inline-block rounded-sm border border-dashed border-current px-2 py-0.5 text-[0.7rem] font-medium tracking-wider uppercase',
        className,
      )}
    >
      {t('draftMarker')}
    </span>
  );
}
