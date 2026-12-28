import { Link } from '@/i18n/navigation';
import type { Service } from '@/content/types';
import { Icon } from '@/components/ui/Icon';

/** Whole card is clickable via the title link's stretched pseudo-element. */
export function ServiceCard({ service, cta, headingLevel = 'h3' }: { service: Service; cta: string; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col border border-navy-900/10 bg-ivory-50 p-8 transition-[border-color,box-shadow,transform] duration-500 ease-out hover:-translate-y-0.5 hover:border-bronze-500/60 hover:shadow-[0_18px_40px_-24px_rgba(15,27,45,0.35)] focus-within:border-bronze-500/60">
      <Icon name={service.icon} className="size-9 text-bronze-700" />
      <Heading className="mt-6 text-2xl leading-snug">
        <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-bronze-700">
          {service.title}
        </Link>
      </Heading>
      <p className="mt-4 flex-1 leading-relaxed text-muted">{service.summary}</p>
      <span aria-hidden="true" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-navy-900">
        {cta}
        <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </article>
  );
}
