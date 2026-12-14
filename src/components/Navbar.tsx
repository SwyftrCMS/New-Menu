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
      className="relative md:sticky md:top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#0E131F]/95"
    >
      {/* Top Bar */}
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onMouseEnter={handleOtherLinkHover}
          onClick={(e) => {
            e.preventDefault();
            handleDesktopNavClick('home');
            setIsMobileOpen(false);
          }}
          className="inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap shrink-0 text-[1.0625rem] font-bold tracking-tight text-slate-900 transition-colors duration-150 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 dark:text-white dark:hover:text-indigo-400"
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
              className="fill-indigo-600 dark:fill-indigo-500"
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
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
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
            className={`group relative inline-flex h-16 cursor-pointer items-center gap-1.5 text-[0.9375rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-indigo-600 ${
              isServicesOpen || isServiceActive
                ? 'text-indigo-600 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <span>Services</span>
            <ChevronDown
              aria-hidden="true"
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                isServicesOpen
                  ? 'rotate-180 text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-400 group-hover:text-slate-700 dark:text-slate-500 dark:group-hover:text-slate-200'
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-indigo-600 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] dark:bg-indigo-400 ${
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 md:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          >
            {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* DESKTOP DROPBOX-STYLE PUSH-DOWN MENU (Expands on hover, pushes hero down) */}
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
            className="hidden overflow-hidden border-t border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#111827] md:block"
          >
            <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left / Main Column: Dropbox-style 2x2 Icon + Title + Brief Description Grid */}
                <div className="lg:col-span-9">
                  <p className="mb-3 px-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Services
                  </p>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                    {SERVICE_ITEMS.map((service) => {
                      const Icon = SERVICE_ICONS[service.id];
                      const isCurrent = activeRoute === service.id;

                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => handleDesktopNavClick(service.id)}
                          className={`group flex items-start gap-3.5 rounded-xl p-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 cursor-pointer ${
                            isCurrent
                              ? 'bg-indigo-50/75 dark:bg-indigo-950/35'
                              : 'hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 ${
                              isCurrent
                                ? 'border-indigo-200 bg-white text-indigo-600 dark:border-indigo-500/40 dark:bg-slate-900 dark:text-indigo-400'
                                : 'border-slate-200/80 bg-slate-50 text-slate-700 group-hover:border-indigo-200 group-hover:bg-white group-hover:text-indigo-600 dark:border-slate-700/80 dark:bg-slate-800/90 dark:text-slate-200 dark:group-hover:border-indigo-500/40 dark:group-hover:bg-slate-900 dark:group-hover:text-indigo-400'
                            }`}
                          >
                            <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`text-[0.9375rem] font-semibold tracking-tight transition-colors duration-150 ${
                                  isCurrent
                                    ? 'text-indigo-600 dark:text-indigo-400'
                                    : 'text-slate-900 group-hover:text-indigo-600 dark:text-slate-100 dark:group-hover:text-indigo-400'
                                }`}
                              >
                                {service.title}
                              </span>
                              <ArrowRight
                                aria-hidden="true"
                                className="h-3.5 w-3.5 -translate-x-1 opacity-0 text-indigo-600 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100 dark:text-indigo-400"
                              />
                            </div>
                            <p className="mt-0.5 text-[13px] leading-snug text-slate-600 dark:text-slate-400">
                              {service.description}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right Column: Subtle Dropbox-style Quick Link Shelf */}
                <div className="hidden lg:flex lg:col-span-3 lg:flex-col lg:justify-between lg:border-l lg:border-slate-200/80 lg:pl-7 dark:lg:border-slate-800">
                  <div>
                    <p className="mb-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                      Get started
                    </p>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      Not sure which service fits best? Book a quick 10-minute chat and we will map out a clear scope.
                    </p>
                  </div>
                  <div className="mt-4 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => handleDesktopNavClick('contact')}
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 cursor-pointer"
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
                      className="group inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white cursor-pointer"
                    >
                      <span>See fixed-quote pricing</span>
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
            className="overflow-hidden border-t border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#0E131F] md:hidden"
          >
            <div className="divide-y divide-slate-100 px-4 py-2 dark:divide-slate-800/70">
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
                  className={`flex min-h-[52px] w-full items-center justify-between text-left text-[1rem] font-medium transition-colors cursor-pointer ${
                    isMobileServicesOpen || isServiceActive
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-800 dark:text-slate-100'
                  }`}
                >
                  <span>Services</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 dark:text-slate-400"
                  >
                    {isMobileServicesOpen ? (
                      <Minus className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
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
                      <div className="space-y-1.5 pb-3 pl-1">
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
                              className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                                isCurrent
                                  ? 'bg-indigo-50/75 dark:bg-indigo-950/35'
                                  : 'bg-slate-50/80 active:bg-slate-100 dark:bg-slate-900/60 dark:active:bg-slate-800'
                              }`}
                            >
                              <span
                                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                                  isCurrent
                                    ? 'border-indigo-200 bg-white text-indigo-600 dark:border-indigo-500/40 dark:bg-slate-900 dark:text-indigo-400'
                                    : 'border-slate-200/80 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200'
                                }`}
                              >
                                <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                              </span>
                              <div className="min-w-0 flex-1">
                                <span
                                  className={`block text-sm font-semibold ${
                                    isCurrent
                                      ? 'text-indigo-600 dark:text-indigo-400'
                                      : 'text-slate-900 dark:text-slate-100'
                                  }`}
                                >
                                  {service.title}
                                </span>
                                <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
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
      className={`group relative inline-flex h-16 cursor-pointer items-center text-[0.9375rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-indigo-600 ${
        isActive
          ? 'text-indigo-600 dark:text-indigo-400'
          : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
      }`}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-indigo-600 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] dark:bg-indigo-400 ${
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
      className={`flex min-h-[52px] w-full items-center justify-between text-left text-[1rem] font-medium transition-colors cursor-pointer ${
        isActive
          ? 'text-indigo-600 underline decoration-indigo-600/60 underline-offset-4 dark:text-indigo-400 dark:decoration-indigo-400/60'
          : 'text-slate-800 dark:text-slate-100'
      }`}
    >
      <span>{label}</span>
    </button>
  );
}
