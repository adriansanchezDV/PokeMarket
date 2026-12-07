import { Outlet } from 'react-router';
import { CompactLayout } from './CompactLayout';

export function CheckoutLayout() {
  return (
    <CompactLayout label="Finalizar compra">
      <div className="mx-auto max-w-5xl">
        <Outlet />
      </div>
    </CompactLayout>
  );
}
