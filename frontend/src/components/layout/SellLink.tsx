import { Plus, Settings } from 'lucide-react';
import { NavLink } from 'react-router';
import { sellDestination } from '@/app/router/navigation';
import { useAppSelector } from '@/app/store/hooks';
import { Button } from '@/components/ui/button';

export function SellLink({ variant = 'button' }: { variant?: 'button' | 'mobile' }) {
  const { user, status } = useAppSelector((state) => state.auth);
  const mobile = variant === 'mobile';
  if (status === 'checking') {
    return (
      <span className={mobile ? 'mobile-nav-item text-muted' : 'px-3 text-sm text-muted'}>
        Vender
      </span>
    );
  }

  const admin = user?.role === 'admin';
  const target =
    status === 'error' ? { to: '/account', label: 'Vender' } : sellDestination(user?.role);
  const Icon = admin ? Settings : Plus;
  const link = (
    <NavLink to={target.to} state={target.state} className={mobile ? 'mobile-nav-item' : 'gap-2'}>
      <Icon size={18} aria-hidden="true" />
      <span>{mobile && admin ? 'Panel' : target.label}</span>
    </NavLink>
  );
  return mobile ? link : <Button asChild>{link}</Button>;
}
