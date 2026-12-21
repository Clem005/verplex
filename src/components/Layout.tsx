import { useEffect, type ReactNode } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { initAnalytics, trackPageview } from '../lib/analytics';
import { useAutoReveal } from './Motion';

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    trackPageview();
  }, [pathname]);
  // After the scroll reset above, so it measures from the top of the page.
  useAutoReveal(pathname);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-lg bg-brand px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

/** Hero wrapper with the black perspective-grid background from the original site. */
export function PageHero({ children }: { children: ReactNode }) {
  return (
    <section className="relative overflow-hidden pb-20 pt-36 sm:pb-24 sm:pt-44">
      <div className="hero-glow" aria-hidden="true" />
      <div className="grid-floor" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black to-transparent" />
      <div className="container-x relative fade-up">{children}</div>
    </section>
  );
}
