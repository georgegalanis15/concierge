import type { ReactNode } from 'react';

// The real root layout (with <html>) is app/[locale]/layout.tsx.
// This pass-through exists because app/not-found.tsx needs a root layout.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
