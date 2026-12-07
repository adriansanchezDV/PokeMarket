import { useId } from 'react';
import { ArrowRight, Store } from 'lucide-react';
import { Link } from 'react-router';
import { sellDestination } from '@/app/router/navigation';
import { useAppSelector } from '@/app/store/hooks';
import { Button } from '@/components/ui/button';

export function SellerAction() {
  const { user, status } = useAppSelector((state) => state.auth);
  if (status === 'checking') {
    return <Button disabled>Comprobando sesión</Button>;
  }
  if (status === 'error') {
    return (
      <Button asChild>
        <Link to="/account">Revisar sesión</Link>
      </Button>
    );
  }
  const target = sellDestination(user?.role);
  const label =
    user?.role === 'seller'
      ? 'Publicar carta'
      : user?.role === 'admin'
        ? target.label
        : 'Crear mi tienda';
  return (
    <Button asChild className="min-h-11">
      <Link to={target.to} state={target.state}>
        {label} <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </Button>
  );
}

export function SellerCTA() {
  const id = useId();
  const role = useAppSelector((state) => state.auth.user?.role);
  const description =
    role === 'seller'
      ? 'Accede a tu panel para preparar publicaciones de tu tienda.'
      : role === 'admin'
        ? 'Accede al panel para gestionar el marketplace.'
        : 'Crea tu propia tienda y empieza a publicar tus cartas en PokéMarket.';
  return (
    <section
      aria-labelledby={id}
      className="rounded-panel bg-foreground p-6 text-surface sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-9"
    >
      <div>
        <Store size={23} className="mb-3 text-primary-soft" aria-hidden="true" />
        <h2 id={id} className="text-xl font-bold tracking-tight sm:text-2xl">
          ¿Tienes cartas que quieres vender?
        </h2>
        <p className="mt-2 text-sm text-border sm:text-base">{description}</p>
      </div>
      <div className="mt-5 shrink-0 sm:mt-0">
        <SellerAction />
      </div>
    </section>
  );
}
