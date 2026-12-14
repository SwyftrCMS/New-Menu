import { useCallback, useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import type { RouteId } from './data/navigation';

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

  return (
    <div className="min-h-screen bg-white text-slate-950 transition-colors duration-200 dark:bg-[#0B0F19] dark:text-slate-50">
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

      <main id="main-content">
        <HeroSection
          activeRoute={activeRoute}
          isServicesOpen={isServicesOpen}
          onOpenServices={() => handleToggleServices()}
        />
      </main>
    </div>
  );
}
