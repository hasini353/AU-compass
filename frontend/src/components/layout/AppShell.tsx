import type { ReactNode } from 'react';
import { Navbar } from './Navbar';

export interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-shell">
      <div className="app-shell__inner">
        <div className="app-shell__top">
          <Navbar />
        </div>
        <main className="app-shell__main" aria-label="AU Compass workspace">
          {children}
        </main>
      </div>
    </div>
  );
}
