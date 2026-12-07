import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

import { useAppDispatch, useAppStore } from '@/app/store/hooks';
import { useLoginMutation } from '../api/authApi';
import { setAuthSessionIfCurrent } from '../store/authSession';
import { getApiErrorMessage } from '@/services/api/apiError';

export function LoginForm() {
  const dispatch = useAppDispatch();
  const store = useAppStore();

  const [login, { isLoading }] = useLoginMutation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    const sessionId = store.getState().auth.sessionId;

    try {
      const response = await login({ email, password }).unwrap();

      dispatch(setAuthSessionIfCurrent(response, sessionId));
    } catch (error: unknown) {
      setError(getApiErrorMessage(error, 'No se ha podido iniciar sesión. Inténtalo de nuevo.'));
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium">
          Correo electrónico
        </label>

        <Input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="min-h-11"
          placeholder="correo@ejemplo.com"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="text-sm font-medium">
          Contraseña
        </label>

        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="min-h-11"
          placeholder="Introduce tu contraseña"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-primary">
          {error}
        </p>
      )}

      <Button type="submit" disabled={isLoading} className="min-h-11 w-full">
        {isLoading ? 'Iniciando sesión...' : 'Iniciar sesión'}
      </Button>
    </form>
  );
}
