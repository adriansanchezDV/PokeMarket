import { baseApi } from '@/services/api/baseApi';
import { uncertainWrite } from '@/features/cart/utils/purchaseError';
import type { Order, OrderItem, OrderRecord } from '../types/order.types';

interface OrderKey {
  sessionId: number;
  orderId: number;
}

export const createOrderKey = (sessionId: number) => 'order:create:' + sessionId;
export const orderActionKey = (sessionId: number) => 'order:action:' + sessionId;

type ChangeOrder = OrderKey & {
  action: 'pay' | 'cancel';
  stockAffected: boolean;
  items: OrderItem[];
};

export const ordersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getOrders: builder.query<Order[], number>({
      query: () => ({ url: '/orders', timeout: 10000 }),
      providesTags: (_result, _error, sessionId) => [{ type: 'Orders', id: sessionId }],
    }),
    getOrder: builder.query<Order, OrderKey>({
      query: ({ orderId }) => ({ url: '/orders/' + orderId, timeout: 10000 }),
      providesTags: (_result, _error, { sessionId, orderId }) => [
        { type: 'Orders', id: sessionId + ':' + orderId },
      ],
    }),
    createOrder: builder.mutation<OrderRecord, { sessionId: number; shippingAddressId: number }>({
      query: ({ shippingAddressId }) => ({
        url: '/orders',
        method: 'POST',
        body: { shippingAddressId },
        timeout: 15000,
      }),
      invalidatesTags: (result, _error, { sessionId }) => [
        { type: 'Cart', id: sessionId },
        { type: 'Orders', id: sessionId },
        ...(result ? [] : [{ type: 'Addresses' as const, id: sessionId }]),
      ],
    }),
    changeOrder: builder.mutation<
      Omit<Order, 'items'> & { items: (OrderItem & { sellerProfile?: { userId: number } })[] },
      ChangeOrder
    >({
      query: ({ orderId, action }) => ({
        url: '/orders/' + orderId + '/' + action,
        method: 'POST',
        timeout: 15000,
      }),
      invalidatesTags: (result, error, { sessionId, orderId, action, stockAffected, items }) => {
        const tags: {
          type:
            | 'Orders'
            | 'Cart'
            | 'Products'
            | 'CardOffers'
            | 'StoreProducts'
            | 'StoreSales'
            | 'Favorites'
            | 'Notifications'
            | 'UnreadNotifications';
          id?: number | string;
        }[] = [
          { type: 'Orders', id: sessionId },
          { type: 'Orders', id: sessionId + ':' + orderId },
        ];
        const stockMayHaveChanged =
          result || (error && (uncertainWrite(error) || error.status === 409));
        if (stockAffected && stockMayHaveChanged) {
          tags.push(
            { type: 'Cart', id: sessionId },
            { type: 'Products', id: 'list' },
            { type: 'StoreSales', id: 'list' },
            { type: 'CardOffers' },
            { type: 'Favorites', id: sessionId },
          );
          for (const id of new Set(items.map((item) => item.productId))) {
            if (id !== null) tags.push({ type: 'Products', id });
          }
          for (const id of new Set(items.map((item) => item.sellerProfileId))) {
            if (id !== null) tags.push({ type: 'StoreProducts', id }, { type: 'StoreSales', id });
          }
        }
        if (
          (action === 'cancel' && (result || (error && uncertainWrite(error)))) ||
          (action === 'pay' &&
            result?.items.some((item) => item.sellerProfile?.userId === result.userId))
        ) {
          tags.push(
            { type: 'Notifications', id: sessionId },
            { type: 'UnreadNotifications', id: sessionId },
          );
        }
        return tags;
      },
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderQuery,
  useCreateOrderMutation,
  useChangeOrderMutation,
} = ordersApi;
