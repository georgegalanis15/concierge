import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { FlutedOrnament } from '@/components/ui/Ornament';

interface Props {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
  /** Optional breadcrumb or label rendered above the eyebrow. */
  top?: ReactNode;
}

/** Title band at the top of inner pages. */
export function PageHeader({ eyebrow, title, intro, children, top }: Props) {
  return (
    <section className="texture-grain relative isolate overflow-hidden border-b border-navy-900/10 bg-ivory-200">
      <FlutedOrnament className="absolute inset-y-0 right-0 -z-10 hidden w-1/3 text-bronze-500/20 md:block [mask-image:linear-gradient(to_left,black,transparent)]" />
      <Container className="py-20 sm:py-28">
        {top}
        <div className="max-w-3xl">
          <p className="eyebrow fade-in">{eyebrow}</p>
          <h1 className="fade-in mt-5 text-5xl leading-[1.05] sm:text-6xl">{title}</h1>
          <div className="hairline fade-in-delay mt-8" aria-hidden="true" />
          {intro && <p className="fade-in-delay mt-8 text-lg leading-relaxed text-muted sm:text-xl">{intro}</p>}
          {children}
        </div>
      </Container>
    </section>
  );
}
