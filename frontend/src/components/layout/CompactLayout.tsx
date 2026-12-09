import { type ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, Outlet } from 'react-router';
import { Brand } from './Brand';

export function CompactLayout({ children, label }: { children?: ReactNode; label?: string }) {
  return (
    <div className="min-h-dvh">
      <header className="border-b border-border bg-surface">
        <div className="market-container flex flex-wrap items-center justify-between gap-2 py-3">
          <Brand />
          <Link
            to="/"
            className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Volver al marketplace
          </Link>
        </div>
      </header>
      <main id="contenido" tabIndex={-1} aria-label={label} className="market-container py-8">
        {children ?? <Outlet />}
      </main>
    </div>
  );
}
