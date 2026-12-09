import type { CartLine, CartProduct } from '../types/cart.types';

export function toCents(value: string) {
  return Math.round(Number(value) * 100);
}

export function cartLineProblem({ product, quantity }: CartLine) {
  if (!product) return 'La publicación ya no existe.';
  if (!product.sellerProfile?.isActive) return 'La tienda no está disponible.';
  if (!product.isActive || product.availability === 'inactive')
    return 'La publicación está inactiva.';
  if (product.stock <= 0 || product.availability === 'out_of_stock')
    return 'La publicación está agotada.';
  if (quantity > product.stock) {
    return product.stock === 1
      ? 'Solo queda 1 unidad disponible.'
      : 'Solo quedan ' + product.stock + ' unidades disponibles.';
  }
}

export function groupCart(lines: CartLine[]) {
  const groups = new Map<
    number | null,
    {
      seller: CartProduct['sellerProfile'];
      items: CartLine[];
      cents: number;
    }
  >();
  let cents = 0;
  let units = 0;
  let blocked = false;
  let incompleteTotal = false;

  for (const line of lines) {
    const seller = line.product?.sellerProfile ?? null;
    const id = line.product?.sellerProfileId ?? null;
    const group = groups.get(id) ?? { seller, items: [], cents: 0 };
    if (line.product) {
      const amount = toCents(line.product.price) * line.quantity;
      group.cents += amount;
      cents += amount;
    } else {
      incompleteTotal = true;
    }
    group.items.push(line);
    groups.set(id, group);
    units += line.quantity;
    if (cartLineProblem(line)) blocked = true;
  }

  return {
    groups,
    cents,
    units,
    blocked,
    incompleteTotal,
    listings: lines.length,
    sellers: [...groups.keys()].filter((id) => id !== null).length,
  };
}

export function cartFingerprint(lines: CartLine[]) {
  return JSON.stringify(
    lines
      .map(({ productId, quantity, product }) => [
        productId,
        quantity,
        product?.price,
        product?.sellerProfileId,
        product?.card?.name,
        product?.condition,
        product?.language,
      ])
      .sort(([a], [b]) => Number(a) - Number(b)),
  );
}
