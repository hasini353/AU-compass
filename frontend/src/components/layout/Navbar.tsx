import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  HelpCircle,
  Languages,
  PanelLeftOpen,
  User,
} from 'lucide-react';
import compassEmblem from '../../assets/compass-emblem.svg';
import './Navbar.css';

interface LanguageOption {
  code: 'EN' | 'HI' | 'Hinglish';
  label: string;
  glyph: string;
}

const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  { code: 'EN', label: 'English', glyph: 'Aa' },
  { code: 'HI', label: 'हिन्दी', glyph: 'अ' },
  { code: 'Hinglish', label: 'Hinglish', glyph: 'A·अ' },
];

export interface NavbarProps {
  desktopSidebarOpen: boolean;
  onOpenSidebar: () => void;
}

export function Navbar({ desktopSidebarOpen, onOpenSidebar }: NavbarProps) {
  const [selectedLang, setSelectedLang] =
    useState<LanguageOption['code']>('EN');
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const switcherRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (
        switcherRef.current &&
        !switcherRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="navbar" aria-label="AU Compass header">
      <div className="navbar__left">
        <button
          type="button"
          className={`navbar__sidebar-toggle${
            !desktopSidebarOpen ? ' navbar__sidebar-toggle--desktop-visible' : ''
          }`}
          aria-label="Open chat history"
          title="Show chat history"
          onClick={onOpenSidebar}
        >
          <PanelLeftOpen size={17} strokeWidth={1.9} aria-hidden="true" />
        </button>

        <div className="navbar__brand">
          <img
            src={compassEmblem}
            alt="AU Compass logo"
            className="navbar__logo"
            width={28}
            height={28}
          />
          <div className="navbar__brand-text">
            <span className="navbar__title">AU Compass</span>
            <span className="navbar__bank-tag">AU BANK</span>
          </div>
        </div>
      </div>

      <div className="navbar__utilities">
        <div className="lang-switcher" ref={switcherRef}>
          <button
            type="button"
            className={`lang-switcher__trigger${
              menuOpen ? ' lang-switcher__trigger--open' : ''
            }`}
            aria-haspopup="listbox"
            aria-expanded={menuOpen}
            aria-label="Select language"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <Languages
              size={15}
              strokeWidth={2}
              className="lang-switcher__icon"
              aria-hidden="true"
            />
            <span className="lang-switcher__code">{selectedLang}</span>
            <ChevronDown
              size={14}
              strokeWidth={2}
              className="lang-switcher__chevron"
              aria-hidden="true"
            />
          </button>

          <div
            className={`lang-switcher__menu${
              menuOpen ? ' lang-switcher__menu--open' : ''
            }`}
            role="listbox"
            aria-label="Language options"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const isActive = option.code === selectedLang;
              return (
                <button
                  key={option.code}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  className={`lang-switcher__option${
                    isActive ? ' lang-switcher__option--active' : ''
                  }`}
                  onClick={() => {
                    setSelectedLang(option.code);
                    setMenuOpen(false);
                  }}
                >
                  <span className="lang-switcher__option-main">
                    <span className="lang-switcher__glyph">{option.glyph}</span>
                    <span className="lang-switcher__label">{option.label}</span>
                  </span>
                  {isActive ? (
                    <Check
                      size={14}
                      strokeWidth={2.4}
                      className="lang-switcher__check"
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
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
          <User size={15} strokeWidth={2} aria-hidden="true" />
        </div>
      </div>
    </header>
  );
}
