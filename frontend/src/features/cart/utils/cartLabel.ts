export function cartLabel(count: number) {
  return count ? 'Carrito, ' + count + (count === 1 ? ' unidad' : ' unidades') : 'Carrito';
}
