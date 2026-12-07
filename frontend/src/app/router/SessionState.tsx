import { useAppDispatch } from '@/app/store/hooks';
import { Button } from '@/components/ui/button';
import { restoreToken } from '@/features/auth/store/authSlice';

export function SessionState({ checking, token }: { checking: boolean; token: string | null }) {
  const dispatch = useAppDispatch();

  if (checking) {
    return (
      <p role="status" className="p-8 text-center">
        Comprobando sesión...
      </p>
    );
  }

  return (
    <div role="alert" className="space-y-4 p-8 text-center">
      <p>No se ha podido comprobar tu sesión. Comprueba tu conexión e inténtalo de nuevo.</p>
      {token && (
        <Button variant="outline" onClick={() => dispatch(restoreToken(token))}>
          Reintentar
        </Button>
      )}
    </div>
  );
}
