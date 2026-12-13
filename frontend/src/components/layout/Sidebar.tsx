import { useState } from 'react';
import {
  History,
  MessageSquare,
  PanelLeftClose,
  SquarePen,
} from 'lucide-react';
import './Sidebar.css';

interface ChatHistoryItem {
  id: string;
  title: string;
  timeframe: string;
}

const PREVIOUS_CHATS: readonly ChatHistoryItem[] = [
  {
    id: 'chat-1',
    title: 'Savings Account Minimum Balance',
    timeframe: 'Today',
  },
  {
    id: 'chat-2',
    title: 'AU Zenith+ Credit Card Charges',
    timeframe: 'Today',
  },
  {
    id: 'chat-3',
    title: 'Home Loan Eligibility & Rates',
    timeframe: 'Yesterday',
  },
  {
    id: 'chat-4',
    title: 'FD Premature Withdrawal Rules',
    timeframe: 'Previous 7 days',
  },
  {
    id: 'chat-5',
    title: 'NEFT & RTGS Transaction Limits',
    timeframe: 'Previous 7 days',
  },
];

export interface SidebarProps {
  desktopOpen: boolean;
  mobileOpen: boolean;
  onCloseDesktop: () => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  desktopOpen,
  mobileOpen,
  onCloseDesktop,
  onCloseMobile,
}: SidebarProps) {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);

  const sidebarClasses = [
    'sidebar',
    !desktopOpen ? 'sidebar--desktop-hidden' : '',
    mobileOpen ? 'sidebar--mobile-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const handleClose = () => {
    onCloseMobile();
    onCloseDesktop();
  };

  return (
    <>
      <div
        className={`sidebar-backdrop${
          mobileOpen ? ' sidebar-backdrop--visible' : ''
        }`}
        aria-hidden="true"
        onClick={onCloseMobile}
      />

      <aside className={sidebarClasses} aria-label="Previous chat history">
        <div className="sidebar__header">
          <span className="sidebar__heading">
            <History
              size={14}
              strokeWidth={2}
              className="sidebar__heading-icon"
              aria-hidden="true"
            />
            <span>Chat History</span>
          </span>

          <button
            type="button"
            className="sidebar__close-btn"
            aria-label="Hide chat history"
            title="Hide sidebar"
            onClick={handleClose}
          >
            <PanelLeftClose size={17} strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          className="sidebar__new-chat"
          onClick={() => {
            setSelectedChatId(null);
            onCloseMobile();
          }}
        >
          <SquarePen
            size={16}
            strokeWidth={2}
            className="sidebar__new-chat-icon"
            aria-hidden="true"
          />
          <span>New chat</span>
        </button>

        <div className="sidebar__section">
          <span className="sidebar__section-label">Recent</span>
          <ul className="sidebar__list">
            {PREVIOUS_CHATS.map((chat) => {
              const isActive = chat.id === selectedChatId;
              return (
                <li key={chat.id}>
                  <button
                    type="button"
                    className={`sidebar__item${
                      isActive ? ' sidebar__item--active' : ''
                    }`}
                    onClick={() => {
                      setSelectedChatId(chat.id);
                      onCloseMobile();
                    }}
                  >
                    <MessageSquare
                      size={15}
                      strokeWidth={1.85}
                      className="sidebar__item-icon"
                      aria-hidden="true"
                    />
                    <span className="sidebar__item-text">
                      <span className="sidebar__item-title">{chat.title}</span>
                      <span className="sidebar__item-meta">
                        {chat.timeframe}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="sidebar__footer">
          <span className="sidebar__status-dot" aria-hidden="true" />
          <span>AU Small Finance Bank</span>
        </div>
      </aside>
    </>
  );
}
