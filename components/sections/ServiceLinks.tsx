import { Link } from '@/i18n/navigation';
import { getServiceTitle } from '@/content';
import type { ServiceSlug } from '@/content/types';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/utils';

/** A short list of links to the services most relevant to an audience. */
export function ServiceLinks({ locale, slugs, className }: { locale: string; slugs: ServiceSlug[]; className?: string }) {
  return (
    <ul className={cn('space-y-2.5', className)}>
      {slugs.map((slug) => (
        <li key={slug}>
          <Link
            href={`/services/${slug}`}
            className="group inline-flex gap-2 text-sm font-medium text-navy-900 transition-colors hover:text-bronze-700"
          >
            <Icon
              name="arrow"
              className="mt-0.5 size-4 text-bronze-700 transition-transform duration-300 group-hover:translate-x-0.5"
            />
            <span className="underline decoration-bronze-500/40 underline-offset-4 group-hover:decoration-bronze-700">
              {getServiceTitle(locale, slug)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
