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
  onOpenMobileSidebar: () => void;
}

export function Navbar({ onOpenMobileSidebar }: NavbarProps) {
  const [selectedLang, setSelectedLang] =
    useState<LanguageOption['code']>('EN');
  const [langOpen, setLangOpen] = useState<boolean>(false);
  const utilitiesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!langOpen) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (
        utilitiesRef.current &&
        !utilitiesRef.current.contains(event.target as Node)
      ) {
        setLangOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [langOpen]);

  return (
    <header className="navbar" aria-label="AU Compass header">
      <div className="navbar__left">
        <button
          type="button"
          className="navbar__sidebar-toggle"
          aria-label="Open chat history"
          title="Open chat history"
          onClick={onOpenMobileSidebar}
        >
          <PanelLeftOpen size={18} strokeWidth={1.9} aria-hidden="true" />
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

      <div className="navbar__utilities" ref={utilitiesRef}>
        <div className="navbar__popover-wrap">
          <button
            type="button"
            className={`lang-switcher__trigger${
              langOpen ? ' lang-switcher__trigger--open' : ''
            }`}
            aria-haspopup="listbox"
            aria-expanded={langOpen}
            aria-label={`Select language (current: ${selectedLang})`}
            title="Switch language"
            onClick={() => setLangOpen((prev) => !prev)}
          >
            <Languages
              size={16}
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
            className={`navbar__popover lang-switcher__menu${
              langOpen ? ' navbar__popover--open' : ''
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
                    setLangOpen(false);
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
          className="navbar__icon-btn navbar__icon-btn--disabled"
          aria-label="Help"
          aria-disabled="true"
          disabled
        >
          <HelpCircle size={18} strokeWidth={1.9} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="navbar__profile"
          aria-label="Customer profile"
          title="Profile (coming soon)"
        >
          <User size={16} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
