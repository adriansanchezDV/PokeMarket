import { accountError, apiStatus } from '@/services/api/accountError';

export function uncertainWrite(error: unknown) {
  const status = apiStatus(error);
  return (
    status === undefined ||
    status === 'FETCH_ERROR' ||
    status === 'TIMEOUT_ERROR' ||
    status === 'PARSING_ERROR' ||
    (typeof status === 'number' && status >= 500)
  );
}

export function purchaseError(error: unknown, fallback: string) {
  const message =
    error &&
    typeof error === 'object' &&
    'data' in error &&
    error.data &&
    typeof error.data === 'object' &&
    'error' in error.data
      ? error.data.error
      : undefined;

  if (typeof message === 'string') {
    if (message.startsWith('Insufficient stock'))
      return 'Ya no hay suficientes unidades disponibles.';
    switch (message) {
      case 'Product out of stock':
        return 'La publicación está agotada.';
      case 'Product is inactive':
        return 'La publicación está inactiva.';
      case 'Seller profile is inactive':
        return 'La tienda está inactiva.';
      case 'Seller profile not found':
        return 'La tienda ya no está disponible.';
      case 'Product not found':
        return 'La publicación ya no está disponible.';
      case 'Shipping address not found':
        return 'La dirección seleccionada ya no está disponible.';
      case 'Cart not found':
      case 'Cart is empty':
        return 'El carrito está vacío.';
      case 'Cart item not found':
        return 'La publicación ya no está en el carrito.';
      case 'Order not found':
        return 'No se ha encontrado este pedido en tu cuenta.';
      case 'Order cannot be paid':
        return 'El estado o la disponibilidad del pedido impide pagarlo.';
      case 'Order cannot be cancelled':
        return 'El estado del pedido o de sus líneas impide cancelarlo.';
    }
  }

  return accountError(error, fallback);
}
