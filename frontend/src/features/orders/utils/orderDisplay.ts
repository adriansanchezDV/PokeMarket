import type { OrderItemStatus, OrderStatus } from '../types/order.types';

export function parseOrderId(value: string | null | undefined) {
  if (!value || !/^[1-9]\d*$/.test(value)) return;
  const id = Number(value);
  return Number.isSafeInteger(id) ? id : undefined;
}

export function checkoutOrderPath(orderId: number) {
  return '/checkout?orderId=' + orderId;
}

export function isPaidOrder(status: OrderStatus) {
  return status === 'paid' || status === 'completed';
}

export const orderStatusLabels: Record<OrderStatus, string> = {
  pending: 'Pendiente de pago',
  paid: 'Pagado',
  completed: 'Completado',
  cancelled: 'Cancelado',
};

export const itemStatusLabels: Record<OrderItemStatus, string> = {
  pending: 'Pendiente',
  processing: 'Preparando',
  shipped: 'Enviado',
  delivered: 'Entregado',
  cancelled: 'Cancelada',
};
