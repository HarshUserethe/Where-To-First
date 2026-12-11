import type { ReactNode } from 'react';
import AppShell from '@/components/layout/AppShell';
import { requireAuth } from '@/lib/auth/session';

export default async function DashboardLayout({ children }: Readonly<{ children: ReactNode }>) {
  const user = await requireAuth();

  return <AppShell user={user}>{children}</AppShell>;
}
