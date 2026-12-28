import { cn } from '@/lib/utils';

/**
 * Architectural line art (arches and columns) drawn in SVG, a tasteful, lightweight
 * alternative to stock photography. Purely decorative.
 */
export function ArchOrnament({ className }: { className?: string }) {
  const arches = [0, 1, 2, 3, 4];
  return (
    <svg viewBox="0 0 480 520" fill="none" aria-hidden="true" focusable="false" className={cn('pointer-events-none', className)}>
      <g stroke="currentColor" strokeWidth="1">
        {arches.map((i) => {
          const x = 16 + i * 92;
          return (
            <g key={i}>
              <path d={`M${x} 520V220a40 40 0 0 1 80 0v300`} />
              <path d={`M${x + 12} 520V226a28 28 0 0 1 56 0v294`} opacity="0.55" />
            </g>
          );
        })}
        <path d="M0 150h480" opacity="0.6" />
        <path d="M0 136h480" opacity="0.35" />
        <path d="M40 136 240 40l200 96" opacity="0.6" />
        <path d="M0 506h480" opacity="0.6" />
      </g>
    </svg>
  );
}

/** Fine vertical lines, like fluted stone. */
export function FlutedOrnament({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="none" fill="none" aria-hidden="true" focusable="false" className={cn('pointer-events-none', className)}>
      <g stroke="currentColor" strokeWidth="1">
        {Array.from({ length: 21 }, (_, i) => (
          <path key={i} d={`M${i * 10} 0v200`} opacity={i % 2 ? 0.4 : 0.8} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  );
}
