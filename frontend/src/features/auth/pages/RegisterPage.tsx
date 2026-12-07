import { Link, useLocation } from 'react-router';
import { getReturnDestination } from '@/app/router/returnDestination';

import { RegisterForm } from '../components/RegisterForm';

export function RegisterPage() {
  const { state } = useLocation();
  return (
    <section className="mx-auto w-full max-w-md py-4 sm:py-10">
      <div className="rounded-panel border border-border bg-surface p-5 shadow-panel sm:p-8">
        <h1 className="mb-2 text-center text-2xl font-bold">Crear cuenta</h1>

        <p className="mb-8 text-center text-sm text-muted">
          Regístrate para empezar a utilizar PokéMarket
        </p>

        <RegisterForm />

        <p className="mt-6 text-center text-sm">
          ¿Ya tienes una cuenta?{' '}
          <Link
            to="/login"
            state={{ from: getReturnDestination(state) }}
            className="font-medium text-primary"
          >
            Inicia sesión
          </Link>
        </p>
      </div>
    </section>
  );
}
