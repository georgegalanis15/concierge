import type { FaqItem } from '@/content/types';
import { Icon } from './Icon';

/**
 * Accessible accordion built on native <details>/<summary>:
 * keyboard operable (Enter/Space), announced correctly by screen readers, works without JavaScript.
 */
export function Accordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-navy-900/10 border-y border-navy-900/10">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left font-serif text-xl leading-snug text-navy-900 transition-colors hover:text-bronze-700 sm:text-2xl">
            <span>{item.question}</span>
            <Icon
              name="plus"
              className="mt-1 size-5 text-bronze-700 transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-3xl pb-7 leading-relaxed text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
