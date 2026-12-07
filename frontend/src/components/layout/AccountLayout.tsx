import { Outlet } from 'react-router';
import { UserRound } from 'lucide-react';
import { useAppSelector } from '@/app/store/hooks';
import { accountAreas, accountNavigation, linksForRole, roleLabels } from '@/app/router/navigation';
import { AreaNavigation } from './AreaNavigation';

export function AccountLayout() {
  const user = useAppSelector((state) => state.auth.user);
  return (
    <div className="area-grid">
      <AreaNavigation
        title="Menú de cuenta"
        sections={accountNavigation}
        secondary={linksForRole(accountAreas, user?.role)}
        identity={
          user && (
            <div className="mb-3 flex items-center gap-3 border-b border-border px-2 pb-3 pt-1">
              <div className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                <UserRound size={20} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="break-all text-sm font-semibold">{user.fullName || user.email}</p>
                <p className="text-xs text-muted">{roleLabels[user.role]}</p>
              </div>
            </div>
          )
        }
      />
      <div className="min-w-0">
        <Outlet />
      </div>
    </div>
  );
}
