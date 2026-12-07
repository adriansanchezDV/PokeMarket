import { type ComponentProps } from 'react';
import { Link, Outlet } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { AreaNavigation } from './AreaNavigation';
import { Brand } from './Brand';
import { UserMenu } from './UserMenu';

export function ManagementLayout({ title, sections }: ComponentProps<typeof AreaNavigation>) {
  return (
    <div className="min-h-dvh">
      <header className="border-b border-border bg-surface">
        <div className="market-container flex flex-wrap items-center justify-between gap-2 py-3">
          <div className="flex flex-wrap items-center gap-x-4">
            <Brand />
            <span className="text-sm font-semibold text-muted">{title}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/"
              className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <ArrowLeft size={16} aria-hidden="true" /> Marketplace
            </Link>
            <UserMenu />
          </div>
        </div>
      </header>
      <main className="market-container area-grid py-6">
        <AreaNavigation title={title} sections={sections} />
        <div className="min-w-0">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
