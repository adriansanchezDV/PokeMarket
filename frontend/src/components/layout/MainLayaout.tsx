import { useRef } from 'react';
import { Outlet, ScrollRestoration } from 'react-router';
import { Footer } from './Footer';
import { Header } from './Header';
import { MobileNavigation } from './MobileNavigation';

export function MainLayout() {
  const search = useRef<HTMLInputElement>(null);

  return (
    <div className="market-shell flex min-h-dvh flex-col">
      <a
        href="#contenido"
        className="sr-only z-50 rounded-control bg-surface p-3 focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Saltar al contenido
      </a>
      <Header searchRef={search} />
      <main id="contenido" tabIndex={-1} className="market-container grow py-6 sm:py-8">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
      <MobileNavigation onSearch={() => search.current?.focus()} />
    </div>
  );
}
