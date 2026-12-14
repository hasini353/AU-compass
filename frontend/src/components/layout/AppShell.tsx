import { useState, type ReactNode } from 'react';
import type { Conversation } from '../../types/conversation';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';

export interface AppShellProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  samplesHidden: boolean;
  onSelectConversation: (conversationId: string) => void;
  onNewChat: () => void;
  onClearSamples: () => void;
  onRestoreSamples: () => void;
  children: ReactNode;
}

export function AppShell({
  conversations,
  activeConversationId,
  samplesHidden,
  onSelectConversation,
  onNewChat,
  onClearSamples,
  onRestoreSamples,
  children,
}: AppShellProps) {
  const [desktopCollapsed, setDesktopCollapsed] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  return (
    <div className="app-shell">
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        samplesHidden={samplesHidden}
        desktopCollapsed={desktopCollapsed}
        mobileOpen={mobileOpen}
        onToggleDesktop={() => setDesktopCollapsed((prev) => !prev)}
        onCloseMobile={() => setMobileOpen(false)}
        onSelectConversation={onSelectConversation}
        onNewChat={onNewChat}
        onClearSamples={onClearSamples}
        onRestoreSamples={onRestoreSamples}
      />

      <div className="app-shell__workspace">
        <div className="app-shell__inner">
          <div className="app-shell__top">
            <Navbar onOpenMobileSidebar={() => setMobileOpen(true)} />
          </div>

          <main className="app-shell__main" aria-label="AU Compass workspace">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
