import { ChevronDown, UserRound } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import {
  accountAreas,
  accountShortcuts,
  linksForRole,
  mobileAccountShortcuts,
} from '@/app/router/navigation';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { clearAuthSession } from '@/features/auth/store/authSession';

export function UserMenu({ mobile = false }: { mobile?: boolean }) {
  const { user, status } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const account = status === 'authenticated' ? user : null;
  const entries =
    status === 'error'
      ? [{ to: '/account', label: 'Revisar sesión' }]
      : account
        ? [
            { to: '/account', label: 'Mi cuenta' },
            ...accountShortcuts,
            ...linksForRole(accountAreas, account.role),
          ]
        : [
            { to: '/login', label: 'Iniciar sesión' },
            { to: '/register', label: 'Registrarse' },
            ...(mobile ? mobileAccountShortcuts : []),
          ];

  if (status === 'checking') {
    return (
      <span role="status" className={mobile ? 'mobile-nav-item text-muted' : 'text-sm text-muted'}>
        Comprobando sesión…
      </span>
    );
  }

  function logout() {
    // Abandona la ruta privada antes de que su guarda reaccione al cierre de sesión.
    void navigate('/', { replace: true, flushSync: true });
    clearAuthSession(dispatch);
  }

  const icon = <UserRound size={18} aria-hidden="true" />;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {mobile ? (
          <button type="button" className="mobile-nav-item">
            {icon}
            <span>Cuenta</span>
          </button>
        ) : (
          <Button variant="ghost" aria-label="Menú de cuenta">
            {icon}
            <span>Cuenta</span>
            <ChevronDown size={14} aria-hidden="true" />
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent side={mobile ? 'top' : 'bottom'}>
        {account && (
          <p className="truncate border-b border-border px-3 py-2 text-sm font-medium">
            {account.fullName || account.email}
          </p>
        )}
        {entries.map(({ to, label }) => (
          <DropdownMenuItem asChild key={to}>
            <Link to={to}>{label}</Link>
          </DropdownMenuItem>
        ))}
        {(account || status === 'error') && (
          <DropdownMenuItem onSelect={logout}>Cerrar sesión</DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
