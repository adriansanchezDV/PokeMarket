import type { RootState } from '@/app/store/store';
import { useAppSelector } from '@/app/store/hooks';
import { ordersApi, createOrderKey, orderActionKey } from '@/features/orders/api/ordersApi';
import { cartApi, cartMutationKey } from '../api/cartApi';

export function shoppingBusy(state: RootState, sessionId: number) {
  return (
    cartApi.endpoints.changeCart.select(cartMutationKey(sessionId))(state).isLoading ||
    ordersApi.endpoints.createOrder.select(createOrderKey(sessionId))(state).isLoading ||
    ordersApi.endpoints.changeOrder.select(orderActionKey(sessionId))(state).isLoading
  );
}

export function useShoppingBusy(sessionId: number | symbol) {
  return useAppSelector((state) => typeof sessionId === 'number' && shoppingBusy(state, sessionId));
}
