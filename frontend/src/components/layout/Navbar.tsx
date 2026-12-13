import { useState } from 'react';
import { Globe, HelpCircle, Search, User } from 'lucide-react';
import compassEmblem from '../../assets/compass-emblem.svg';
import './Navbar.css';

const NAV_ITEMS = ['Overview', 'Explore', 'Compare', 'Sources'] as const;
type NavItem = (typeof NAV_ITEMS)[number];

export function Navbar() {
  const [activeItem, setActiveItem] = useState<NavItem>('Overview');
  const [language, setLanguage] = useState<string>('EN');

  return (
    <header className="navbar" aria-label="AU Compass navigation">
      <div className="navbar__brand">
        <img
          src={compassEmblem}
          alt="AU Compass logo"
          className="navbar__logo"
          width={28}
          height={28}
        />
        <span className="navbar__title">AU Compass</span>
      </div>

      <nav className="navbar__nav" aria-label="Primary navigation">
        {NAV_ITEMS.map((item) => {
          const isActive = item === activeItem;
          return (
            <button
              key={item}
              type="button"
              className={`navbar__nav-item${
                isActive ? ' navbar__nav-item--active' : ''
              }`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => setActiveItem(item)}
            >
              {item}
            </button>
          );
        })}
      </nav>

      <div className="navbar__utilities">
        <button
          type="button"
          className="navbar__icon-btn"
          aria-label="Search"
          title="Search"
        >
          <Search size={17} strokeWidth={1.9} aria-hidden="true" />
        </button>

        <div className="navbar__language">
          <Globe size={14} strokeWidth={1.9} aria-hidden="true" />
          <select
            aria-label="Language selector"
            className="navbar__language-select"
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
          >
            <option value="EN">EN</option>
            <option value="HI">HI</option>
            <option value="Hinglish">Hinglish</option>
          </select>
        </div>

        <button
          type="button"
          className="navbar__icon-btn"
          aria-label="Help"
          title="Help"
        >
          <HelpCircle size={17} strokeWidth={1.9} aria-hidden="true" />
        </button>

        <div
          className="navbar__profile"
          aria-label="User profile placeholder"
          title="Profile"
        >
          <User size={16} strokeWidth={1.9} aria-hidden="true" />
        </div>
      </div>
    </header>
  );
}
