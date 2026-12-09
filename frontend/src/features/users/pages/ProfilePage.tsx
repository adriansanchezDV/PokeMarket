import { UserRound } from 'lucide-react';
import { skipToken } from '@reduxjs/toolkit/query';
import { roleLabels } from '@/app/router/navigation';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { PageIntro } from '@/components/common/PreviewSection';
import { useAccountSession } from '@/features/auth/hooks/useAccountSession';
import { accountError } from '@/services/api/accountError';
import { formatAccountDate } from '@/utils/accountDate';
import { useGetMeQuery } from '../api/usersApi';
import { ProfileForm } from '../components/ProfileForm';

export function ProfilePage() {
  const sessionId = useAccountSession();
  const result = useGetMeQuery(sessionId);
  const profile = result.currentData;
  const created = formatAccountDate(profile?.created_at);

  return (
    <div className="space-y-5">
      <PageIntro
        title="Mi perfil"
        description="Consulta y actualiza la información de tu cuenta."
        parent={{ label: 'Mi cuenta', to: '/account' }}
      />
      {result.isError && (
        <ErrorState
          message={accountError(result.error, 'No se ha podido cargar el perfil.')}
          onRetry={() => void result.refetch()}
        />
      )}
      {!profile && result.isFetching && <LoadingSkeleton message="Cargando perfil." />}
      {profile && sessionId !== skipToken && (
        <>
          <section
            aria-label="Información de cuenta"
            className="flex flex-wrap items-center gap-4 rounded-panel border border-border bg-surface p-4 sm:p-5"
          >
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
              <UserRound size={25} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="wrap-anywhere font-bold">{profile.fullName || profile.email}</h2>
              <p className="text-sm text-muted">
                {roleLabels[profile.role]}
                {created && <> · Cuenta creada el {created}</>}
              </p>
            </div>
          </section>
          <ProfileForm key={sessionId} profile={profile} sessionId={sessionId} />
        </>
      )}
    </div>
  );
}
