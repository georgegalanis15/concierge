import type { ProcessStep } from '@/content/types';
import { cn } from '@/lib/utils';
import { Icon } from '@/components/ui/Icon';

/** Numbered steps. `detailed` shows each step's bullet list (How It Works page). */
export function ProcessSteps({ steps, detailed, stepLabel }: { steps: ProcessStep[]; detailed?: boolean; stepLabel: (n: number) => string }) {
  return (
    <ol className={cn('grid gap-px overflow-hidden border border-navy-900/10 bg-navy-900/10', detailed ? 'md:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-4')}>
      {steps.map((step, i) => (
        <li key={step.title} className="reveal flex flex-col bg-ivory-100 p-8 sm:p-10">
          <span className="font-serif text-5xl leading-none text-bronze-700" aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          <span className="sr-only">{stepLabel(i + 1)}: </span>
          <h3 className="mt-6 text-2xl">{step.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{step.summary}</p>
          {detailed && (
            <ul className="mt-6 space-y-3 border-t border-navy-900/10 pt-6">
              {step.details.map((d) => (
                <li key={d} className="flex gap-3 text-sm leading-relaxed text-navy-900">
                  <Icon name="check" className="mt-0.5 size-4 text-bronze-700" strokeWidth={1.75} />
                  {d}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}
