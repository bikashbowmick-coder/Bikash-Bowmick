import React, { useEffect, useRef } from 'react';
import { ChevronRight, Moon, Sun, X } from 'lucide-react';
import { HEADER_COPY, Language, NAV_ITEMS, ThemeMode } from '../data/portfolioContent';

interface MobileMenuDrawerProps {
  id: string;
  isOpen: boolean;
  language: Language;
  theme: ThemeMode;
  activeSection: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  onClose: (closedViaNavigation: boolean) => void;
  onNavigateSection: (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => void;
  onLanguageSelect: (lang: Language) => void;
  onThemeToggle: () => void;
}

export const MobileMenuDrawer: React.FC<MobileMenuDrawerProps> = ({
  id,
  isOpen,
  language,
  theme,
  activeSection,
  triggerRef,
  onClose,
  onNavigateSection,
  onLanguageSelect,
  onThemeToggle,
}) => {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const closedViaNavRef = useRef(false);

  const copy = HEADER_COPY[language];

  // Manage body scroll lock, focus transfer, Escape dismissal, and Tab focus trap
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = '';
      if (wasOpenRef.current && !closedViaNavRef.current) {
        triggerRef.current?.focus();
      }
      wasOpenRef.current = false;
      closedViaNavRef.current = false;
      return;
    }

    wasOpenRef.current = true;
    closedViaNavRef.current = false;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closedViaNavRef.current = false;
        onClose(false);
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) {
    return null;
  }

  const handleBackdropDismiss = () => {
    closedViaNavRef.current = false;
    onClose(false);
  };

  const handleCloseButton = () => {
    closedViaNavRef.current = false;
    onClose(false);
  };

  const handleItemSelect = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    closedViaNavRef.current = true;
    onNavigateSection(event, sectionId);
  };

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-title`}
    >
      {/* Backdrop Scrim */}
      <div
        aria-hidden="true"
        onClick={handleBackdropDismiss}
        className="fixed inset-0 transition-opacity duration-200"
        style={{ backgroundColor: 'var(--color-backdrop-scrim)' }}
      />

      {/* Collapsible Slide-Over Panel */}
      <div
        id={id}
        ref={drawerRef}
        className="relative z-50 flex h-full w-full max-w-[320px] flex-col overflow-y-auto p-5 shadow-2xl"
        style={{
          backgroundColor: 'var(--color-surface-raised)',
          borderLeft: '1px solid var(--color-border-subtle)',
        }}
      >
        {/* Drawer Header */}
        <div
          className="flex items-center justify-between gap-3 pb-4"
          style={{ borderBottom: '1px solid var(--color-border-subtle)' }}
        >
          <span
            id={`${id}-title`}
            className="text-base font-bold"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--color-text-primary)',
            }}
          >
            {copy.mobileMenuTitle}
          </span>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleCloseButton}
            aria-label={copy.closeMenuLabel}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] transition-colors duration-150 cursor-pointer"
            style={{
              backgroundColor: 'var(--color-action-secondary-bg)',
              color: 'var(--color-action-secondary-text)',
              border: '1px solid var(--color-border-default)',
            }}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Section Links */}
        <nav aria-label={copy.navAriaLabel} className="mt-4 flex flex-1 flex-col gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(event) => handleItemSelect(event, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className="flex min-h-[44px] items-center justify-between rounded-[10px] px-4 py-2.5 text-base font-medium transition-colors duration-150"
                style={{
                  backgroundColor: isActive ? 'var(--color-surface-overlay)' : 'transparent',
                  color: isActive ? 'var(--color-text-link)' : 'var(--color-text-primary)',
                  border: isActive
                    ? '1px solid var(--color-border-default)'
                    : '1px solid transparent',
                }}
              >
                <span>{item.label[language]}</span>
                <ChevronRight
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                  style={{
                    color: isActive ? 'var(--color-text-link)' : 'var(--color-text-muted)',
                  }}
                />
              </a>
            );
          })}
        </nav>

        {/* Drawer Utility Controls: Language Switcher & Theme Toggle */}
        <div
          className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4"
          style={{ borderTop: '1px solid var(--color-border-subtle)' }}
        >
          <div
            role="group"
            aria-label={copy.languageGroupLabel}
            className="inline-flex min-h-[44px] items-center rounded-[10px] p-1"
            style={{
              backgroundColor: 'var(--color-surface-overlay)',
              border: '1px solid var(--color-border-default)',
            }}
          >
            <button
              type="button"
              onClick={() => onLanguageSelect('en')}
              aria-pressed={language === 'en'}
              className="min-h-[36px] min-w-[40px] rounded-[8px] px-2.5 text-xs font-semibold tracking-wide transition-colors duration-150 cursor-pointer"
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
            <button
              type="button"
              lang="bn"
              onClick={() => onLanguageSelect('bn')}
              aria-pressed={language === 'bn'}
              className="min-h-[36px] min-w-[48px] rounded-[8px] px-2.5 text-[13px] font-semibold transition-colors duration-150 cursor-pointer"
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

          <button
            type="button"
            onClick={onThemeToggle}
            aria-pressed={theme === 'dark'}
            aria-label={theme === 'dark' ? copy.switchToLight : copy.switchToDark}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] px-3.5 text-sm font-medium transition-colors duration-150 cursor-pointer"
            style={{
              backgroundColor: 'var(--color-action-secondary-bg)',
              color: 'var(--color-action-secondary-text)',
              border: '1px solid var(--color-border-default)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{theme === 'dark' ? copy.lightModeLabel : copy.darkModeLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
