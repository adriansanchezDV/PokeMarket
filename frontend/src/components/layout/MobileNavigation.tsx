import { Search } from 'lucide-react';
import { NavLink } from 'react-router';
import { homeNavigation, mobileCart } from '@/app/router/navigation';
import { CartCountBadge } from '@/features/cart/components/CartCountBadge';
import { cartLabel } from '@/features/cart/utils/cartLabel';
import { SellLink } from './SellLink';
import { UserMenu } from './UserMenu';

export function MobileNavigation({
  onSearch,
  cartCount,
}: {
  onSearch: () => void;
  cartCount: number;
}) {
  return (
    <nav
      aria-label="Navegación móvil"
      className="mobile-nav fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-border bg-surface md:hidden"
    >
      <NavLink to={homeNavigation.to} end className="mobile-nav-item">
        <homeNavigation.Icon size={18} aria-hidden="true" />
        <span>{homeNavigation.label}</span>
      </NavLink>
      <button type="button" className="mobile-nav-item" onClick={onSearch}>
        <Search size={18} aria-hidden="true" />
        <span>Buscar</span>
      </button>
      <SellLink variant="mobile" />
      <NavLink to={mobileCart.to} aria-label={cartLabel(cartCount)} className="mobile-nav-item">
        <span className="relative inline-flex">
          <mobileCart.Icon size={18} aria-hidden="true" />
          <CartCountBadge count={cartCount} />
        </span>
        <span>{mobileCart.label}</span>
      </NavLink>
      <UserMenu mobile />
    </nav>
  );
}
