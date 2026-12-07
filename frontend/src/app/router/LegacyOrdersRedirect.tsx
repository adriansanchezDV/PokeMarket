import { Navigate, useLocation } from 'react-router';

export function LegacyOrdersRedirect() {
  const { search, hash } = useLocation();
  return <Navigate to={{ pathname: '/account/orders', search, hash }} replace />;
}
