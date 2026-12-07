import type { Ref } from 'react';
import { NavLink } from 'react-router';
import { headerActions } from '@/app/router/navigation';
import { Brand } from './Brand';
import { MainNavigation } from './MainNavigation';
import { SearchBar } from './SearchBar';
import { AuthStatus } from '@/features/auth/components/AuthStatus';

export function Header({ searchRef }: { searchRef: Ref<HTMLInputElement> }) {
  return (
    <header className="border-b border-border bg-surface">
      <div className="market-container grid items-center gap-2 py-2 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-3 lg:gap-4">
        <Brand />
        <SearchBar inputRef={searchRef} />
        <div className="hidden items-center gap-1 md:flex">
          {headerActions.map(({ label, Icon, to }) => (
            <NavLink
              key={to}
              to={to}
              className="nav-link flex-col gap-1 px-2 py-1.5 text-xs text-muted"
            >
              <Icon size={18} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
          <AuthStatus />
        </div>
      </div>
      <div className="md:border-t md:border-border">
        <MainNavigation />
      </div>
    </header>
  );
}
