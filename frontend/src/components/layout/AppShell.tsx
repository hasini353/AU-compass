import { useState, type ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';

export interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState<boolean>(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  const handleOpenSidebar = () => {
    setDesktopSidebarOpen(true);
    setMobileSidebarOpen(true);
  };

  return (
    <div className="app-shell">
      <Sidebar
        desktopOpen={desktopSidebarOpen}
        mobileOpen={mobileSidebarOpen}
        onCloseDesktop={() => setDesktopSidebarOpen(false)}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="app-shell__workspace">
        <div className="app-shell__inner">
          <div className="app-shell__top">
            <Navbar
              desktopSidebarOpen={desktopSidebarOpen}
              onOpenSidebar={handleOpenSidebar}
            />
          </div>

          <main className="app-shell__main" aria-label="AU Compass workspace">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
