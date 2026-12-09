import { skipToken } from '@reduxjs/toolkit/query';
import { useAppSelector } from '@/app/store/hooks';

export function useAccountSession() {
  return useAppSelector(({ auth }) =>
    auth.status === 'authenticated' && auth.token && auth.user ? auth.sessionId : skipToken,
  );
}
