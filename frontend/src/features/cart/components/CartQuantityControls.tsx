import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { CartAction } from '../api/cartApi';
import type { CartLine } from '../types/cart.types';

export function CartQuantityControls({
  line,
  name,
  busy,
  onChange,
}: {
  line: CartLine;
  name: string;
  busy: boolean;
  onChange: (action: CartAction) => void;
}) {
  const { product, quantity, productId } = line;
  const stock = product?.stock ?? 0;
  const canIncrease = product?.availability === 'available' && quantity < stock;
  const decrement = Math.min(quantity - 1, stock);
  const canDecrease = decrement >= 1;
  const setQuantity = (next: number) => onChange({ kind: 'quantity', productId, quantity: next });
  return (
    <div className="flex flex-wrap items-center gap-1">
      <div
        role="group"
        aria-label={'Cantidad de ' + name}
        className="inline-flex items-center gap-1 rounded-control border border-border"
      >
        <Button
          variant="ghost"
          className="size-10 p-0"
          aria-label={'Reducir cantidad de ' + name}
          disabled={!canDecrease}
          aria-disabled={busy || !canDecrease}
          onClick={() => !busy && setQuantity(decrement)}
        >
          <Minus size={16} aria-hidden="true" />
        </Button>
        <span aria-live="polite" className="min-w-6 text-center text-sm font-bold tabular-nums">
          {quantity}
        </span>
        <Button
          variant="ghost"
          className="size-10 p-0"
          aria-label={'Aumentar cantidad de ' + name}
          disabled={!canIncrease}
          aria-disabled={busy || !canIncrease}
          onClick={() => !busy && setQuantity(quantity + 1)}
        >
          <Plus size={16} aria-hidden="true" />
        </Button>
      </div>
      <Button
        variant="ghost"
        className="px-2 text-primary"
        aria-label={'Eliminar ' + name}
        aria-disabled={busy}
        onClick={() => !busy && onChange({ kind: 'remove', productId })}
      >
        <Trash2 size={16} aria-hidden="true" />
        <span>Eliminar</span>
      </Button>
    </div>
  );
}
