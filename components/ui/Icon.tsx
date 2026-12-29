import type { IconName } from '@/content/types';
import { cn } from '@/lib/utils';

type UiIcon = 'arrow' | 'check' | 'plus' | 'menu' | 'close' | 'mail' | 'phone' | 'clock' | 'globe' | 'lock';

const paths: Record<IconName | UiIcon, string[]> = {
  household: ['M3 10.5 12 3l9 7.5', 'M5 9.5V21h14V9.5', 'M10 21v-6h4v6'],
  cashflow: ['M3 17l5-5 4 4 8-8', 'M14 8h6v6', 'M3 21h18'],
  tax: ['M7 3h7l5 5v13H7z', 'M14 3v5h5', 'M10 13h6', 'M10 17h6'],
  vault: ['M4 4h16v16H4z', 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z', 'M12 10.5v3', 'M17.5 9v6', 'M6 20v1.5', 'M18 20v1.5'],
  shield: ['M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z', 'M9 12l2 2 4-4'],
  property: ['M4 21V8l8-5 8 5v13', 'M3 21h18', 'M9 21v-5h6v5', 'M9 11h.01', 'M15 11h.01'],
  key: ['M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M11 12l9-9', 'M16 7l3 3', 'M14 9l2 2'],
  family: [
    'M9 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    'M17 6.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
    'M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6',
    'M15.5 14.3c.5-.2 1-.3 1.5-.3 2.8 0 5 2.2 5 5',
  ],
  medical: ['M6 5h12v16H6z', 'M9 3h6v4H9z', 'M12 10.5v6', 'M9 13.5h6'],
  signpost: ['M12 3v18', 'M8 21h8', 'M5 5.5h11l2.5 2.5-2.5 2.5H5z', 'M19 12.5H8l-2.5 2.5L8 17.5h11z'],
  briefcase: ['M3 7h18v13H3z', 'M8 7V4h8v3', 'M3 13h18', 'M11 13v2h2v-2'],
  network: [
    'M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
    'M5 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
    'M19 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
    'M11 6.8 6 16.2',
    'M13 6.8l5 9.4',
    'M7 18h10',
  ],
  arrow: ['M5 12h14', 'M13 6l6 6-6 6'],
  check: ['M5 12.5l4.5 4.5L19 7.5'],
  plus: ['M12 5v14', 'M5 12h14'],
  menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
  close: ['M6 6l12 12', 'M18 6 6 18'],
  mail: ['M3 6h18v12H3z', 'M3 6l9 7 9-7'],
  phone: ['M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z'],
  clock: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M12 7v5l3 2'],
  globe: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M3 12h18', 'M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z'],
  lock: ['M5 11h14v10H5z', 'M8 11V7a4 4 0 0 1 8 0v4', 'M12 15v2'],
};

export function Icon({ name, className, strokeWidth = 1.25 }: { name: IconName | UiIcon; className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn('shrink-0', className)}
    >
      {paths[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
