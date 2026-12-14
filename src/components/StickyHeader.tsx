import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun } from 'lucide-react';
import { HEADER_COPY, Language, NAV_ITEMS, ThemeMode } from '../data/portfolioContent';
import { MobileMenuDrawer } from './MobileMenuDrawer';

interface StickyHeaderProps {
  language: Language;
  theme: ThemeMode;
  activeSection: string;
  onLanguageChange: (lang: Language) => void;
  onThemeToggle: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const MOBILE_DRAWER_ID = 'mobile-nav-drawer';

export const StickyHeader: React.FC<StickyHeaderProps> = ({
  language,
  theme,
  activeSection,
  onLanguageChange,
  onThemeToggle,
  onNavigateSection,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const copy = HEADER_COPY[language];

  // Subtle elevated header shadow once scrolled past top
  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Collapse mobile menu automatically when viewport expands to desktop layout
  useEffect(() => {
    const handleResize = () => {
      const desktopThreshold = language === 'bn' ? 1280 : 1024;
      if (window.innerWidth >= desktopThreshold && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen, language]);

  const handleCloseDrawer = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const handleLinkClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
      event.preventDefault();
      setIsMobileMenuOpen(false);
      onNavigateSection(sectionId);
    },
    [onNavigateSection],
  );

  const handleLanguageSelect = useCallback(
    (nextLang: Language) => {
      if (nextLang === language) return;
      onLanguageChange(nextLang);
      setLiveAnnouncement(HEADER_COPY[nextLang].languageChangedAnnouncement);
    },
    [language, onLanguageChange],
  );

  const handleThemeClick = useCallback(() => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    onThemeToggle();
    setLiveAnnouncement(nextTheme === 'light' ? copy.themeChangedToLight : copy.themeChangedToDark);
  }, [copy.themeChangedToDark, copy.themeChangedToLight, onThemeToggle, theme]);

  // Bangla labels are slightly wider; switch to drawer below xl (1280px) when Bangla is active
  // to prevent cramped wrapping, while English fits cleanly from lg (1024px) up.
  const desktopNavVisibility = language === 'bn' ? 'hidden xl:flex' : 'hidden lg:flex';
  const mobileToggleVisibility = language === 'bn' ? 'flex xl:hidden' : 'flex lg:hidden';

  return (
    <>
      {/* Accessible Skip Link (WCAG 2.2 SC 2.4.1) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2.5 focus:rounded-[10px] focus:text-sm focus:font-semibold"
        style={{
          backgroundColor: 'var(--color-action-primary-bg)',
          color: 'var(--color-action-primary-text)',
        }}
      >
        {copy.skipToContent}
      </a>

      {/* Polite Screen-Reader Status Region */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      <header
        className={`sticky top-0 z-20 w-full backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-150 ${
          hasScrolled ? 'shadow-md' : ''
        }`}
        style={{
          backgroundColor: 'var(--color-surface-header)',
          borderBottom: '1px solid var(--color-border-subtle)',
        }}
      >
        <div className="mx-auto flex min-h-16 max-w-[1280px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
          {/* Brand Wordmark (Single-line text, no decorative dots or badges) */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="shrink-0 whitespace-nowrap py-2 text-base font-bold tracking-tight transition-colors duration-150 sm:text-lg"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--color-text-primary)',
            }}
          >
            {copy.brandName}
          </a>

          {/* Desktop Single-Row Section Navigation (8 exact PRD items) */}
          <nav
            aria-label={copy.navAriaLabel}
            className={`${desktopNavVisibility} items-center gap-1 xl:gap-2`}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative shrink-0 whitespace-nowrap rounded-[6px] px-2.5 py-2 text-sm font-medium transition-colors duration-150 ${
                    language === 'bn' ? 'text-[14.5px]' : 'text-[14px]'
                  }`}
                  style={{
                    color: isActive ? 'var(--color-text-link)' : 'var(--color-text-secondary)',
                  }}
                >
                  {item.label[language]}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-2.5 bottom-0.5 left-2.5 h-[2px] rounded-full"
                      style={{ backgroundColor: 'var(--color-text-link)' }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Utility Controls: EN | বাংলা Switcher, Theme Toggle, Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            {/* Language Switcher (EN | বাংলা) */}
            <div
              role="group"
              aria-label={copy.languageGroupLabel}
              className="inline-flex min-h-[40px] items-center rounded-[10px] p-0.5"
              style={{
                backgroundColor: 'var(--color-surface-overlay)',
                border: '1px solid var(--color-border-default)',
              }}
            >
              <button
                type="button"
                onClick={() => handleLanguageSelect('en')}
                aria-pressed={language === 'en'}
                className="min-h-[36px] min-w-[36px] rounded-[8px] px-2 text-xs font-semibold tracking-wide transition-colors duration-150 cursor-pointer sm:min-w-[38px] sm:px-2.5"
                style={{
                  backgroundColor:
                    language === 'en' ? 'var(--color-action-primary-bg)' : 'transparent',
                  color:
                    language === 'en'
                      ? 'var(--color-action-primary-text)'
                      : 'var(--color-text-secondary)',
                }}
              >
                EN
              </button>
              <span
                aria-hidden="true"
                className="px-0.5 text-xs select-none"
                style={{ color: 'var(--color-text-muted)' }}
              >
                |
              </span>
              <button
                type="button"
                lang="bn"
                onClick={() => handleLanguageSelect('bn')}
                aria-pressed={language === 'bn'}
                className="min-h-[36px] min-w-[42px] rounded-[8px] px-2 text-[13px] font-semibold transition-colors duration-150 cursor-pointer sm:min-w-[46px] sm:px-2.5"
                style={{
                  fontFamily: "'Hind Siliguri', sans-serif",
                  backgroundColor:
                    language === 'bn' ? 'var(--color-action-primary-bg)' : 'transparent',
                  color:
                    language === 'bn'
                      ? 'var(--color-action-primary-text)'
                      : 'var(--color-text-secondary)',
                }}
              >
                বাংলা
              </button>
            </div>

            {/* Dark / Light Theme Toggle */}
            <button
              type="button"
              onClick={handleThemeClick}
              aria-pressed={theme === 'dark'}
              aria-label={theme === 'dark' ? copy.switchToLight : copy.switchToDark}
              title={theme === 'dark' ? copy.switchToLight : copy.switchToDark}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] transition-colors duration-150 cursor-pointer lg:h-10 lg:w-10"
              style={{
                backgroundColor: 'var(--color-action-secondary-bg)',
                color: 'var(--color-action-secondary-text)',
                border: '1px solid var(--color-border-default)',
              }}
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Moon className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            {/* Mobile / Tablet Collapsible Menu Trigger */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-expanded={isMobileMenuOpen}
              aria-controls={MOBILE_DRAWER_ID}
              aria-label={copy.openMenuLabel}
              className={`${mobileToggleVisibility} h-11 w-11 shrink-0 items-center justify-center rounded-[10px] transition-colors duration-150 cursor-pointer`}
              style={{
                backgroundColor: 'var(--color-action-secondary-bg)',
                color: 'var(--color-action-secondary-text)',
                border: '1px solid var(--color-border-default)',
              }}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Collapsible Mobile Navigation Drawer */}
      <MobileMenuDrawer
        id={MOBILE_DRAWER_ID}
        isOpen={isMobileMenuOpen}
        language={language}
        theme={theme}
        activeSection={activeSection}
        triggerRef={menuButtonRef}
        onClose={handleCloseDrawer}
        onNavigateSection={handleLinkClick}
        onLanguageSelect={handleLanguageSelect}
        onThemeToggle={handleThemeClick}
      />
    </>
  );
};
