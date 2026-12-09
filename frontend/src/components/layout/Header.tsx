import type { Ref } from 'react';
import { Bell } from 'lucide-react';
import { NavLink } from 'react-router';
import { headerActions } from '@/app/router/navigation';
import { AuthStatus } from '@/features/auth/components/AuthStatus';
import { useAccountSession } from '@/features/auth/hooks/useAccountSession';
import { CartCountBadge } from '@/features/cart/components/CartCountBadge';
import { cartLabel } from '@/features/cart/utils/cartLabel';
import { useGetUnreadCountQuery } from '@/features/notifications/api/notificationsApi';
import { UnreadNotificationBadge } from '@/features/notifications/components/UnreadNotificationBadge';
import { Brand } from './Brand';
import { MainNavigation } from './MainNavigation';
import { SearchBar } from './SearchBar';

const notificationsPath = '/account/notifications';

export function Header({
  searchRef,
  cartCount,
}: {
  searchRef: Ref<HTMLInputElement>;
  cartCount: number;
}) {
  const unread = useGetUnreadCountQuery(useAccountSession());
  const count = unread.isError ? undefined : unread.currentData?.count;
  const notificationLabel = count ? 'Notificaciones, ' + count + ' sin leer' : 'Notificaciones';

  return (
    <header className="border-b border-border bg-surface">
      <div className="market-container grid grid-cols-[auto_1fr] items-center gap-2 py-2 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-3 lg:gap-4">
        <Brand />
        <NavLink
          to={notificationsPath}
          aria-label={notificationLabel}
          className="nav-link size-11 justify-center justify-self-end p-0 text-muted md:hidden"
        >
          <span className="relative inline-flex">
            <Bell size={20} aria-hidden="true" />
            <UnreadNotificationBadge count={count} />
          </span>
        </NavLink>
        <div className="col-span-2 min-w-0 md:col-span-1">
          <SearchBar inputRef={searchRef} />
        </div>
        <div className="hidden items-center gap-1 md:flex">
          {headerActions.map(({ label, Icon, to }) => (
            <NavLink
              key={to}
              to={to}
              aria-label={
                to === notificationsPath
                  ? notificationLabel
                  : to === '/cart'
                    ? cartLabel(cartCount)
                    : undefined
              }
              className="nav-link flex-col gap-1 px-2 py-1.5 text-xs text-muted"
            >
              <span className="relative inline-flex">
                <Icon size={18} aria-hidden="true" />
                {to === notificationsPath && <UnreadNotificationBadge count={count} />}
                {to === '/cart' && <CartCountBadge count={cartCount} />}
              </span>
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
