'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

// Hides its children on invite pages (/with/<token>).
//
// WHY the menu, footer and sticky bar go: someone arriving from a friend's
// message has one thing to do, and a download bar would compete with it.
// WHY the analytics go: the address of an invite page IS the key to that
// invite, and every analytics script reports the address it runs on. A tool
// that never loads cannot leak it.
export default function NotOnInvites({ children }: { children: ReactNode }) {
  return usePathname()?.startsWith('/with/') ? null : <>{children}</>;
}
