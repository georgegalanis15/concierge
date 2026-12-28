import type { ComponentProps } from 'react';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { Icon } from './Icon';

type Variant = 'primary' | 'secondary' | 'light' | 'outlineLight';

const variants: Record<Variant, string> = {
  primary: 'bg-navy-900 text-ivory-50 hover:bg-navy-700',
  secondary: 'border border-navy-900/30 text-navy-900 hover:border-navy-900 hover:bg-navy-900/[0.04]',
  light: 'bg-ivory-100 text-navy-900 hover:bg-white',
  outlineLight: 'border border-ivory-100/40 text-ivory-50 hover:border-ivory-100 hover:bg-ivory-100/[0.06]',
};

export const buttonClasses = (variant: Variant = 'primary', className?: string) =>
  cn(
    'group inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-300 ease-out',
    variants[variant],
    className,
  );

type Props = ComponentProps<typeof Link> & { variant?: Variant; arrow?: boolean };

export function ButtonLink({ variant = 'primary', arrow, className, children, ...props }: Props) {
  return (
    <Link className={buttonClasses(variant, className)} {...props}>
      {children}
      {arrow && <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />}
    </Link>
  );
}

/** Understated text link with an arrow. */
export function ArrowLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        'group inline-flex items-center gap-2 text-sm font-medium text-navy-900 underline decoration-bronze-500/60 underline-offset-[6px] transition-colors hover:decoration-navy-900',
        className,
      )}
      {...props}
    >
      {children}
      <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    </Link>
  );
}
