import { useCallback, useEffect, useState } from 'react';
import { ContactPageSection } from './components/ContactPageSection';
import { DigitalBusinessGuide } from './components/DigitalBusinessGuide';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PricingPageSection } from './components/PricingPageSection';
import { ServicePageSections } from './components/ServicePageSections';
import { SERVICE_ITEMS, type RouteId } from './data/navigation';
import type { ServiceId } from './data/servicePages';

const isServiceRoute = (route: RouteId): route is ServiceId =>
  SERVICE_ITEMS.some((item) => item.id === route);

export default function App() {
  const [activeRoute, setActiveRoute] = useState<RouteId>('home');
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('techstack-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [isDark]);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const handleToggleServices = useCallback((open?: boolean) => {
    setIsServicesOpen((prev) => (typeof open === 'boolean' ? open : !prev));
  }, []);

  const faqSurface =
    isServiceRoute(activeRoute) || activeRoute === 'pricing' ? 'canvas' : 'surface';

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:border focus:border-slate-300 focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900 dark:focus:border-slate-700 dark:focus:bg-slate-900 dark:focus:text-white"
      >
        Skip to content
      </a>

      <Navbar
        activeRoute={activeRoute}
        onSelectRoute={setActiveRoute}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        isServicesOpen={isServicesOpen}
        onToggleServices={handleToggleServices}
      />

      <main id="main-content" className="flex-1">
        {activeRoute !== 'contact' && activeRoute !== 'digital-business-101' && (
          <HeroSection
            activeRoute={activeRoute}
            isServicesOpen={isServicesOpen}
            onOpenServices={() => handleToggleServices()}
          />
        )}
        {isServiceRoute(activeRoute) && (
          <ServicePageSections
            serviceId={activeRoute}
            onSelectRoute={setActiveRoute}
          />
        )}
        {activeRoute === 'pricing' && (
          <PricingPageSection onSelectRoute={setActiveRoute} />
        )}
        {activeRoute === 'contact' && <ContactPageSection />}
        {activeRoute === 'digital-business-101' && (
          <DigitalBusinessGuide onSelectRoute={setActiveRoute} />
        )}
        {activeRoute !== 'digital-business-101' && (
          <FaqSection
            onSelectRoute={setActiveRoute}
            surface={faqSurface}
          />
        )}
      </main>

      <Footer activeRoute={activeRoute} onSelectRoute={setActiveRoute} />
    </div>
  );
}
