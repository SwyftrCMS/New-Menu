import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Compass,
  Globe,
  Layers,
  Menu,
  Minus,
  Plus,
  Workflow,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICE_ITEMS, type RouteId, type ServiceMenuItem } from '../data/navigation';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  activeRoute: RouteId;
  onSelectRoute: (route: RouteId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  isServicesOpen: boolean;
  onToggleServices: (open?: boolean) => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const SERVICE_ICONS: Record<ServiceMenuItem['id'], typeof Globe> = {
  'website-development': Globe,
  'app-development': Layers,
  'business-automations': Workflow,
  'digitalise-your-business': Compass,
};

export function Navbar({
  activeRoute,
  onSelectRoute,
  isDark,
  onToggleTheme,
  isServicesOpen,
  onToggleServices,
}: NavbarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const isServiceActive = SERVICE_ITEMS.some((item) => item.id === activeRoute);

  const cancelScheduledClose = useCallback(() => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    cancelScheduledClose();
    closeTimeoutRef.current = window.setTimeout(() => {
      onToggleServices(false);
    }, 140);
  }, [cancelScheduledClose, onToggleServices]);

  const openServicesHover = useCallback(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;
    cancelScheduledClose();
    onToggleServices(true);
  }, [cancelScheduledClose, onToggleServices]);

  useEffect(() => {
    return () => cancelScheduledClose();
  }, [cancelScheduledClose]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        cancelScheduledClose();
        onToggleServices(false);
        setIsMobileOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-services-toggle]')) return;
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        cancelScheduledClose();
        onToggleServices(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [cancelScheduledClose, onToggleServices]);

  useEffect(() => {
    if (isServicesOpen && typeof window !== 'undefined' && window.innerWidth < 768) {
      setIsMobileOpen(true);
      setIsMobileServicesOpen(true);
    }
  }, [isServicesOpen]);

  const handleDesktopNavClick = (route: RouteId) => {
    cancelScheduledClose();
    onSelectRoute(route);
    onToggleServices(false);
  };

  const handleOtherLinkHover = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;
    if (isServicesOpen) {
      cancelScheduledClose();
      onToggleServices(false);
    }
  };

  const handleMobileNavClick = (route: RouteId) => {
    onSelectRoute(route);
    setIsMobileOpen(false);
    setIsMobileServicesOpen(false);
  };

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleClose}
      className="relative md:sticky md:top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-menu)]/95 backdrop-blur-md transition-colors duration-200"
    >
      {/* Top Bar */}
      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-8 px-6 sm:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onMouseEnter={handleOtherLinkHover}
          onClick={(e) => {
            e.preventDefault();
            handleDesktopNavClick('home');
            setIsMobileOpen(false);
          }}
          className="inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap shrink-0 text-[1.125rem] font-bold tracking-[-0.03em] text-[var(--ink-primary)] transition-colors duration-150 hover:text-[var(--accent-indigo-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-indigo-ink)]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="2"
              y="2"
              width="20"
              height="20"
              rx="6"
              fill="var(--accent-indigo)"
            />
            <path
              d="M7.5 9.25L12 7L16.5 9.25M7.5 12.25L12 14.5L16.5 12.25M7.5 15.25L12 17.5L16.5 15.25"
              stroke="white"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>TechStack Sydney</span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
          <DesktopNavLink
            label="Home"
            isActive={activeRoute === 'home' && !isServicesOpen}
            onMouseEnter={handleOtherLinkHover}
            onClick={() => handleDesktopNavClick('home')}
          />

          <button
            type="button"
            aria-expanded={isServicesOpen}
            aria-controls="desktop-services-mega-menu"
            onMouseEnter={openServicesHover}
            onFocus={openServicesHover}
            onClick={() => {
              cancelScheduledClose();
              onToggleServices(!isServicesOpen);
            }}
            className={`group relative inline-flex h-[68px] cursor-pointer items-center gap-1.5 text-[0.95rem] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--accent-indigo-ink)] ${
              isServicesOpen || isServiceActive
                ? 'text-[var(--menu-selected-ink)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <span>Services</span>
            <ChevronDown
              aria-hidden="true"
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                isServicesOpen
                  ? 'rotate-180 text-[var(--menu-selected-ink)]'
                  : 'text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)]'
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--accent-indigo)] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isServicesOpen || isServiceActive
                  ? 'scale-x-100'
                  : 'scale-x-0 group-hover:scale-x-100'
              }`}
            />
          </button>

          <DesktopNavLink
            label="Pricing"
            isActive={activeRoute === 'pricing' && !isServicesOpen}
            onMouseEnter={handleOtherLinkHover}
            onClick={() => handleDesktopNavClick('pricing')}
          />

          <DesktopNavLink
            label="Contact Us"
            isActive={activeRoute === 'contact' && !isServicesOpen}
            onMouseEnter={handleOtherLinkHover}
            onClick={() => handleDesktopNavClick('contact')}
          />
        </nav>

        {/* Zone 3: Dark Mode Toggle + Mobile Menu Button */}
        <div
          onMouseEnter={handleOtherLinkHover}
          className="flex items-center gap-2.5 shrink-0"
        >
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />

          <button
            type="button"
            aria-expanded={isMobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-150 hover:bg-[var(--bg-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo-ink)] md:hidden cursor-pointer"
          >
            {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* DESKTOP DROPBOX-STYLE PUSH-DOWN MENU */}
      <AnimatePresence initial={false}>
        {isServicesOpen && (
          <motion.div
            id="desktop-services-mega-menu"
            key="desktop-mega"
            onMouseEnter={cancelScheduledClose}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="hidden overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-menu)] md:block"
          >
            <div className="mx-auto max-w-[1240px] px-6 py-8 sm:px-8">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                {/* Left / Main Column: Dropbox-style 2x2 Grid */}
                <div className="lg:col-span-9">
                  <p className="mb-3.5 px-3.5 text-xs font-semibold tracking-wide text-[var(--ink-secondary)]">
                    Services
                  </p>
                  <div className="grid grid-cols-2 gap-x-5 gap-y-2">
                    {SERVICE_ITEMS.map((service) => {
                      const Icon = SERVICE_ICONS[service.id];
                      const isCurrent = activeRoute === service.id;

                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => handleDesktopNavClick(service.id)}
                          className={`group flex items-start gap-4 rounded-xl p-3.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo-ink)] cursor-pointer ${
                            isCurrent
                              ? 'bg-[var(--menu-hover-bg)]'
                              : 'hover:bg-[var(--menu-hover-bg)]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 ${
                              isCurrent
                                ? 'border-[var(--accent-indigo)]/40 bg-[var(--bg-surface)] text-[var(--menu-selected-ink)]'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] group-hover:border-[var(--accent-indigo)]/40 group-hover:bg-[var(--bg-surface)] group-hover:text-[var(--menu-hover-ink)]'
                            }`}
                          >
                            <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`text-[0.95rem] font-semibold tracking-[-0.01em] transition-colors duration-150 ${
                                  isCurrent
                                    ? 'text-[var(--menu-selected-ink)]'
                                    : 'text-[var(--ink-primary)] group-hover:text-[var(--menu-hover-ink)]'
                                }`}
                              >
                                {service.title}
                              </span>
                              <ArrowRight
                                aria-hidden="true"
                                className="h-3.5 w-3.5 -translate-x-1 opacity-0 text-[var(--menu-hover-ink)] transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100"
                              />
                            </div>
                            <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
                              {service.description}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right Column: Quick Link Shelf */}
                <div className="hidden lg:flex lg:col-span-3 lg:flex-col lg:justify-between lg:border-l lg:border-[var(--border-subtle)] lg:pl-8">
                  <div>
                    <p className="mb-3 text-xs font-semibold tracking-wide text-[var(--ink-secondary)]">
                      Get started
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                      Not sure which service fits best? Book a quick 10-minute chat and we will map out a clear scope.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleDesktopNavClick('contact')}
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-indigo-ink)] transition-colors hover:underline underline-offset-4 cursor-pointer"
                    >
                      <span>Book a free audit</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDesktopNavClick('pricing')}
                      className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)] cursor-pointer"
                    >
                      <span>View pricing &amp; packages</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE PUSH-DOWN NAVIGATION */}
      <AnimatePresence initial={false}>
        {isMobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            key="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-menu)] md:hidden"
          >
            <div className="divide-y divide-[var(--border-subtle)]/60 px-6 py-3">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: 0.03, ease: EASE_OUT }}
              >
                <MobileNavItem
                  label="Home"
                  isActive={activeRoute === 'home'}
                  onClick={() => handleMobileNavClick('home')}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: 0.07, ease: EASE_OUT }}
              >
                <button
                  type="button"
                  aria-expanded={isMobileServicesOpen}
                  onClick={() => setIsMobileServicesOpen((prev) => !prev)}
                  className={`flex min-h-[54px] w-full items-center justify-between text-left text-[1.0625rem] font-semibold transition-colors cursor-pointer ${
                    isMobileServicesOpen || isServiceActive
                      ? 'text-[var(--menu-selected-ink)]'
                      : 'text-[var(--ink-primary)]'
                  }`}
                >
                  <span>Services</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-secondary)]"
                  >
                    {isMobileServicesOpen ? (
                      <Minus className="h-4 w-4 text-[var(--menu-selected-ink)]" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isMobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-2 pb-4 pl-1">
                        {SERVICE_ITEMS.map((service, idx) => {
                          const Icon = SERVICE_ICONS[service.id];
                          const isCurrent = activeRoute === service.id;

                          return (
                            <motion.button
                              key={service.id}
                              type="button"
                              onClick={() => handleMobileNavClick(service.id)}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 4 }}
                              transition={{
                                duration: 0.2,
                                delay: idx * 0.04,
                                ease: EASE_OUT,
                              }}
                              className={`flex w-full items-start gap-3.5 rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                                isCurrent
                                  ? 'border-[var(--accent-indigo)]/40 bg-[var(--menu-hover-bg)]'
                                  : 'border-[var(--border-subtle)]/70 bg-[var(--bg-canvas)]/70'
                              }`}
                            >
                              <span
                                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                                  isCurrent
                                    ? 'border-[var(--accent-indigo)]/40 bg-[var(--bg-surface)] text-[var(--menu-selected-ink)]'
                                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                                }`}
                              >
                                <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                              </span>
                              <div className="min-w-0 flex-1">
                                <span
                                  className={`block text-sm font-semibold ${
                                    isCurrent
                                      ? 'text-[var(--menu-selected-ink)]'
                                      : 'text-[var(--ink-primary)]'
                                  }`}
                                >
                                  {service.title}
                                </span>
                                <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                                  {service.description}
                                </p>
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: 0.11, ease: EASE_OUT }}
              >
                <MobileNavItem
                  label="Pricing"
                  isActive={activeRoute === 'pricing'}
                  onClick={() => handleMobileNavClick('pricing')}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: 0.15, ease: EASE_OUT }}
              >
                <MobileNavItem
                  label="Contact Us"
                  isActive={activeRoute === 'contact'}
                  onClick={() => handleMobileNavClick('contact')}
                />
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

interface DesktopNavLinkProps {
  label: string;
  isActive: boolean;
  onMouseEnter: () => void;
  onClick: () => void;
}

function DesktopNavLink({ label, isActive, onMouseEnter, onClick }: DesktopNavLinkProps) {
  return (
    <button
      type="button"
      onMouseEnter={onMouseEnter}
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      className={`group relative inline-flex h-[68px] cursor-pointer items-center text-[0.95rem] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--accent-indigo-ink)] ${
        isActive
          ? 'text-[var(--menu-selected-ink)]'
          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
      }`}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--accent-indigo)] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        }`}
      />
    </button>
  );
}

interface MobileNavItemProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

function MobileNavItem({ label, isActive, onClick }: MobileNavItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      className={`flex min-h-[54px] w-full items-center justify-between text-left text-[1.0625rem] font-semibold transition-colors cursor-pointer ${
        isActive
          ? 'text-[var(--menu-selected-ink)] underline underline-offset-4'
          : 'text-[var(--ink-primary)]'
      }`}
    >
      <span>{label}</span>
    </button>
  );
}
