import type { ReactNode } from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import type { SessionUser } from '@/types/auth';

type AppShellProps = {
  children: ReactNode;
  user?: SessionUser | null;
};

export default function AppShell({ children, user }: AppShellProps) {
  return (
    <div className="app-container">
      <SiteHeader user={user} />
      {children}
    </div>
  );
}
