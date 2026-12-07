import { Navigate, Outlet, useLocation } from 'react-router';
import { useAppSelector } from '@/app/store/hooks';
import { getReturnDestination } from './returnDestination';
import { SessionState } from './SessionState';

export function GuestRoute() {
  const { status, token, user } = useAppSelector((state) => state.auth);
  const { state } = useLocation();

  if (status === 'checking' || status === 'error') {
    return <SessionState checking={status === 'checking'} token={token} />;
  }

  if (status === 'authenticated' && token && user) {
    return <Navigate to={getReturnDestination(state) ?? '/account'} replace />;
  }

  return <Outlet />;
}
