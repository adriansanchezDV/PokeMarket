const formatter = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });

export function PriceDisplay({ value }: { value: string | number }) {
  const amount = Number(value);
  return <>{Number.isFinite(amount) ? formatter.format(amount) : 'Precio no disponible'}</>;
}
