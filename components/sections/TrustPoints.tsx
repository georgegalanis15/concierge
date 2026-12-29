import type { TitledText } from '@/content/types';
import { Icon } from '@/components/ui/Icon';

/** Confidentiality commitments, for dark backgrounds. */
export function TrustPoints({ points, credentials }: { points: TitledText[]; credentials?: string }) {
  return (
    <>
      <ul className="mt-14 grid gap-px overflow-hidden border border-ivory-100/15 bg-ivory-100/15 sm:grid-cols-2">
        {points.map((p) => (
          <li key={p.title} className="reveal bg-navy-900 p-8 sm:p-10">
            <Icon name="lock" className="size-7 text-bronze-400" />
            <h3 className="mt-5 text-2xl text-ivory-50">{p.title}</h3>
            <p className="mt-3 leading-relaxed text-ivory-100/75">{p.body}</p>
          </li>
        ))}
      </ul>
      {/* Real memberships/credentials only (no invented awards or press logos). Set `credentials` in content/<locale>/company.ts. */}
      {credentials && (
        <p className="mt-8 border border-ivory-100/30 px-6 py-5 text-center text-sm text-ivory-100/75">{credentials}</p>
      )}
    </>
  );
}
