import type { Testimonial } from '@/content/types';

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((item, i) => (
        <figure key={i} className="reveal flex flex-col border border-dashed border-navy-900/25 bg-ivory-50 p-8">
          <span aria-hidden="true" className="font-serif text-6xl leading-none text-bronze-500">
            “
          </span>
          <blockquote className="mt-2 flex-1 font-serif text-xl leading-snug text-navy-900 italic">
            <p>{item.quote}</p>
          </blockquote>
          <figcaption className="mt-8 border-t border-navy-900/10 pt-5 text-sm">
            <span className="block font-medium text-navy-900">{item.attribution}</span>
            <span className="mt-1 block text-muted">{item.context}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
