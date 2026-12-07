import { Link, useLocation } from 'react-router';

import { LoginForm } from '../components/LoginForm';
import { getReturnDestination } from '@/app/router/returnDestination';

export function LoginPage() {
  const location = useLocation();

  const registrationSuccess = location.state?.registrationSuccess === true;

  return (
    <section className="mx-auto w-full max-w-md py-4 sm:py-10">
      <div className="rounded-panel border border-border bg-surface p-5 shadow-panel sm:p-8">
        <h1 className="mb-2 text-center text-2xl font-bold">Iniciar sesión</h1>

        <p className="mb-8 text-center text-sm text-muted">Accede a tu cuenta de PokéMarket</p>

        {registrationSuccess && (
          <p
            role="status"
            className="mb-6 rounded-control bg-success-soft p-3 text-sm text-success-foreground"
          >
            Tu cuenta se ha creado correctamente. Ya puedes iniciar sesión.
          </p>
        )}

        <LoginForm />

        <p className="mt-6 text-center text-sm">
          ¿Todavía no tienes cuenta?{' '}
          <Link
            to="/register"
            state={{ from: getReturnDestination(location.state) }}
            className="font-medium text-primary"
          >
            Regístrate
          </Link>
        </p>
      </div>
    </section>
  );
}
