import { NavLink } from 'react-router';
import { mainNavigation } from '@/app/router/navigation';
import { SellLink } from './SellLink';

export function MainNavigation() {
  return (
    <nav
      aria-label="Navegación principal"
      className="market-container hidden min-h-12 items-center justify-between gap-4 py-1 md:flex"
    >
      <ul className="flex flex-wrap items-center gap-1">
        {mainNavigation.map(({ to, label }) => (
          <li key={to}>
            <NavLink to={to} end={to === '/'} className="nav-link">
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
      <SellLink />
    </nav>
  );
}
