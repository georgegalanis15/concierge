import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Props {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  className?: string;
  id?: string;
}

export function SectionHeading({ eyebrow, title, intro, align = 'left', as: Tag = 'h2', className, id }: Props) {
  const centered = align === 'center';
  return (
    <div className={cn('max-w-2xl', centered && 'mx-auto text-center', className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag id={id} className={cn('mt-4 text-4xl leading-[1.1] sm:text-5xl', Tag === 'h1' && 'sm:text-6xl')}>
        {title}
      </Tag>
      <div className={cn('hairline mt-6', centered && 'mx-auto')} aria-hidden="true" />
      {intro && <p className="mt-6 text-lg leading-relaxed text-muted [.on-dark_&]:text-ivory-100/75">{intro}</p>}
    </div>
  );
}
