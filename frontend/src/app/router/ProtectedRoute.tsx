import { Navigate, Outlet, useLocation } from 'react-router';

import { useAppSelector } from '@/app/store/hooks';
import { returnState } from './returnDestination';
import { SessionState } from './SessionState';

import type { UserRole } from '@/features/auth/types/auth.types';

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
  redirectByRole?: Partial<Record<UserRole, string>>;
  standalone?: boolean;
}

export function ProtectedRoute({ allowedRoles, redirectByRole, standalone }: ProtectedRouteProps) {
  const { user, token, status } = useAppSelector((state) => state.auth);

  const location = useLocation();

  if (status === 'checking' || status === 'error') {
    const feedback = <SessionState checking={status === 'checking'} token={token} />;
    return standalone ? <main>{feedback}</main> : feedback;
  }

  if (status !== 'authenticated' || !user || !token) {
    return <Navigate to="/login" replace state={returnState(location)} />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={redirectByRole?.[user.role] ?? '/forbidden'} replace />;
  }

  return <Outlet />;
}
